"""
Procedural Blender 4.2+ script to model, UV-unwrap, Cycles GPU-bake, and export
the sculptural 3D hero centerpiece for azmi.web.id.

Run with:
  blender --background --python scripts/blender/build_hero_core.py -- \
    --out-dir /tmp/hero_core_build
"""

import argparse
import math
import os
import sys

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-dir", default="/tmp/hero_core_build")
    parser.add_argument("--bake-samples", type=int, default=96)
    parser.add_argument("--render-samples", type=int, default=128)
    parser.add_argument("--bake-size", type=int, default=2048)
    parser.add_argument("--ao-size", type=int, default=1024)
    parser.add_argument("--still-size", type=int, default=1200)
    return parser.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def setup_cycles_gpu():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences

    backend = None
    for candidate in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = candidate
            prefs.get_devices()
            gpu_devices = [d for d in prefs.devices if d.type == candidate]
            if gpu_devices:
                for d in prefs.devices:
                    d.use = d.type == candidate
                backend = candidate
                break
        except Exception:
            continue

    if backend:
        scene.cycles.device = "GPU"
        print(f"[Cycles] Enabled GPU backend: {backend}")
        for d in prefs.devices:
            if d.use:
                print(f"  - Device: {d.name} ({d.type})")
    else:
        scene.cycles.device = "CPU"
        print("[Cycles] Falling back to CPU")

    scene.cycles.use_denoising = True
    try:
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
    except Exception:
        pass
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 2
    scene.cycles.ao_bounces = 2
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Punchy"
    except Exception:
        pass
    scene.view_settings.exposure = 0.0


def make_material(name, base_color, roughness=0.4, metallic=0.0, coat=0.0, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission is not None and emission_strength > 0.0:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength

    # Subtle micro-grain roughness variation for tactile ceramic/anodized hardware feel
    tex_coord = nodes.new("ShaderNodeTexCoord")
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 38.0
    noise.inputs["Detail"].default_value = 6.0
    noise.inputs["Roughness"].default_value = 0.6

    map_range = nodes.new("ShaderNodeMapRange")
    map_range.inputs["From Min"].default_value = 0.25
    map_range.inputs["From Max"].default_value = 0.75
    map_range.inputs["To Min"].default_value = max(0.08, roughness - 0.06)
    map_range.inputs["To Max"].default_value = min(0.95, roughness + 0.06)

    links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], map_range.inputs["Value"])
    links.new(map_range.outputs["Result"], bsdf.inputs["Roughness"])
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def add_bevel(obj, width=0.025, segments=3, angle_limit=math.radians(32)):
    mod = obj.modifiers.new(name="Bevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = angle_limit
    mod.harden_normals = False
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)


def shade_auto_smooth(obj):
    mesh = obj.data
    for poly in mesh.polygons:
        poly.use_smooth = True
    # Apply Weighted Normal modifier so flat architectural faces stay razor-flat
    # while beveled edges catch crisp satin studio highlights.
    mod = obj.modifiers.new(name="WeightedNormal", type="WEIGHTED_NORMAL")
    mod.mode = "FACE_AREA"
    mod.weight = 50
    mod.keep_sharp = False
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)


def create_chamfered_frame(name, mat):
    """
    Create a clean, quad-based sculptural octagonal-square monolithic frame
    with a circular/octagonal stepped aperture through the Y axis (front-back in Blender,
    which maps to Z in glTF/Three.js).
    """
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    segs = 32
    r_inner = 0.64
    half_depth = 0.22

    # Outer profile: rounded-chamfered square (superellipse-like octagon)
    # Inner profile: smooth circle
    front_outer = []
    front_inner = []
    back_outer = []
    back_inner = []

    for i in range(segs):
        theta = (i / segs) * 2.0 * math.pi + math.pi / segs
        ca = math.cos(theta)
        sa = math.sin(theta)
        # Superellipse exponent n=4.2 gives a refined Braun/Dieter Rams squircle monolith
        n = 4.2
        denom = (abs(ca) ** n + abs(sa) ** n) ** (1.0 / n)
        r_out = 1.02 / denom

        ox, oz = ca * r_out, sa * r_out
        ix, iz = ca * r_inner, sa * r_inner

        # Slight front/back taper for architectural presence
        front_outer.append(bm.verts.new((ox, -half_depth, oz)))
        back_outer.append(bm.verts.new((ox, half_depth, oz)))
        front_inner.append(bm.verts.new((ix, -half_depth + 0.03, iz)))
        back_inner.append(bm.verts.new((ix, half_depth - 0.03, iz)))

    bm.verts.ensure_lookup_table()
    for i in range(segs):
        j = (i + 1) % segs
        # Front face ring
        bm.faces.new((front_outer[i], front_outer[j], front_inner[j], front_inner[i]))
        # Back face ring
        bm.faces.new((back_outer[j], back_outer[i], back_inner[i], back_inner[j]))
        # Outer wall
        bm.faces.new((front_outer[j], front_outer[i], back_outer[i], back_outer[j]))
        # Inner aperture wall
        bm.faces.new((front_inner[i], front_inner[j], back_inner[j], back_inner[i]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj.data.materials.append(mat)
    add_bevel(obj, width=0.028, segments=3, angle_limit=math.radians(28))
    shade_auto_smooth(obj)
    return obj


def create_stepped_ring(name, r_outer, r_inner, depth, y_offset, segs, mat, bevel_w=0.012):
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    hd = depth * 0.5
    fo, fi, bo, bi = [], [], [], []
    for i in range(segs):
        theta = (i / segs) * 2.0 * math.pi
        ca, sa = math.cos(theta), math.sin(theta)
        fo.append(bm.verts.new((ca * r_outer, y_offset - hd, sa * r_outer)))
        bo.append(bm.verts.new((ca * r_outer, y_offset + hd, sa * r_outer)))
        fi.append(bm.verts.new((ca * r_inner, y_offset - hd, sa * r_inner)))
        bi.append(bm.verts.new((ca * r_inner, y_offset + hd, sa * r_inner)))

    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((fo[i], fo[j], fi[j], fi[i]))
        bm.faces.new((bo[j], bo[i], bi[i], bi[j]))
        bm.faces.new((fo[j], fo[i], bo[i], bo[j]))
        bm.faces.new((fi[i], fi[j], bi[j], bi[i]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj.data.materials.append(mat)
    add_bevel(obj, width=bevel_w, segments=2, angle_limit=math.radians(30))
    shade_auto_smooth(obj)
    return obj


def create_radial_struts(name, mat):
    """Four precision chamfered radial bridges holding the inner gimbal assembly."""
    objs = []
    for idx in range(4):
        angle = math.radians(45 + idx * 90)
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
        strut = bpy.context.active_object
        strut.name = f"{name}_{idx}"
        # Span from inner bezel (~0.62) inward to gimbal (~0.45)
        strut.scale = (0.14, 0.085, 0.055)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(strut, width=0.011, segments=2)

        radius = 0.545
        strut.location = (math.cos(angle) * radius, 0.0, math.sin(angle) * radius)
        strut.rotation_euler = (0.0, -angle, 0.0)
        strut.data.materials.append(mat)
        shade_auto_smooth(strut)
        objs.append(strut)
    return objs


def create_side_fins(name, mat):
    """Tactile precision heatsink ribs recessed/mounted along the left & right flanks."""
    objs = []
    for side in (-1, 1):
        for k in (-1, 0, 1):
            bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
            fin = bpy.context.active_object
            fin.name = f"{name}_{side}_{k}"
            fin.scale = (0.055, 0.28, 0.042)
            bpy.ops.object.transform_apply(scale=True)
            add_bevel(fin, width=0.009, segments=2)
            fin.location = (side * 1.035, 0.0, k * 0.13)
            fin.data.materials.append(mat)
            shade_auto_smooth(fin)
            objs.append(fin)
    return objs


def create_corner_pins(name, mat):
    """Four subtle machined hardware pins at the chamfered corners."""
    objs = []
    offset = 0.785
    for sx in (-1, 1):
        for sz in (-1, 1):
            bpy.ops.mesh.primitive_cylinder_add(
                vertices=16, radius=0.036, depth=0.47, location=(sx * offset, 0.0, sz * offset)
            )
            pin = bpy.context.active_object
            pin.name = f"{name}_{sx}_{sz}"
            pin.rotation_euler = (math.radians(90), 0.0, 0.0)
            bpy.ops.object.transform_apply(rotation=True)
            add_bevel(pin, width=0.008, segments=2)
            pin.data.materials.append(mat)
            shade_auto_smooth(pin)
            objs.append(pin)
    return objs


def create_central_core(mat_shell, mat_band, mat_accent):
    """
    A faceted, beveled architectural AI compute core suspended at the center:
    - Truncated/beveled cube-octahedron monolith rotated dynamically
    - Dark titanium equatorial collar
    - Cobalt-blue precision status ring/jewel
    """
    bpy.ops.mesh.primitive_cube_add(size=0.46, location=(0, 0, 0))
    core = bpy.context.active_object
    core.name = "ComputeCore_Shell"
    # Heavy first chamfer creates an architectural truncated-cube / cuboctahedron silhouette
    add_bevel(core, width=0.11, segments=1, angle_limit=math.radians(20))
    # Second fine bevel catches soft warm studio rim highlights
    add_bevel(core, width=0.018, segments=3, angle_limit=math.radians(20))
    core.rotation_euler = (math.radians(28), math.radians(22), math.radians(34))
    core.data.materials.append(mat_shell)
    shade_auto_smooth(core)

    # Equatorial dark titanium collar around the core
    collar = create_stepped_ring(
        "ComputeCore_Collar",
        r_outer=0.315,
        r_inner=0.255,
        depth=0.068,
        y_offset=0.0,
        segs=24,
        mat=mat_band,
        bevel_w=0.009,
    )
    collar.rotation_euler = (math.radians(54), math.radians(-26), math.radians(18))

    # Cobalt precision accent ring nested just inside the collar
    jewel_ring = create_stepped_ring(
        "ComputeCore_CobaltRing",
        r_outer=0.326,
        r_inner=0.304,
        depth=0.022,
        y_offset=0.0,
        segs=28,
        mat=mat_accent,
        bevel_w=0.004,
    )
    jewel_ring.rotation_euler = collar.rotation_euler.copy()

    return [core, collar, jewel_ring]


def create_mid_seam(name, mat):
    """Recessed dark anodized titanium mid-chassis seam between front and rear shells."""
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    segs = 32
    r_inner = 0.65
    half_depth = 0.055
    fo, fi, bo, bi = [], [], [], []
    for i in range(segs):
        theta = (i / segs) * 2.0 * math.pi + math.pi / segs
        ca, sa = math.cos(theta), math.sin(theta)
        n = 4.2
        denom = (abs(ca) ** n + abs(sa) ** n) ** (1.0 / n)
        r_out = 1.032 / denom
        ox, oz = ca * r_out, sa * r_out
        ix, iz = ca * r_inner, sa * r_inner
        fo.append(bm.verts.new((ox, -half_depth, oz)))
        bo.append(bm.verts.new((ox, half_depth, oz)))
        fi.append(bm.verts.new((ix, -half_depth, iz)))
        bi.append(bm.verts.new((ix, half_depth, iz)))

    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((fo[i], fo[j], fi[j], fi[i]))
        bm.faces.new((bo[j], bo[i], bi[i], bi[j]))
        bm.faces.new((fo[j], fo[i], bo[i], bo[j]))
        bm.faces.new((fi[i], fi[j], bi[j], bi[i]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj.data.materials.append(mat)
    add_bevel(obj, width=0.008, segments=2, angle_limit=math.radians(30))
    shade_auto_smooth(obj)
    return obj


def build_sculpture():
    # Materials harmonized with azmi.web.id:
    # Warm matte stoneware/ceramic (#dcd8cd), satin dark titanium (#222420),
    # warm graphite (#454741), and signature cobalt blue (#243bd9)
    mat_ceramic = make_material(
        "WarmCeramic", base_color=(0.74, 0.72, 0.66), roughness=0.46, metallic=0.05, coat=0.10
    )
    mat_titanium = make_material(
        "DarkTitanium", base_color=(0.11, 0.12, 0.105), roughness=0.34, metallic=0.72, coat=0.08
    )
    mat_graphite = make_material(
        "WarmGraphite", base_color=(0.24, 0.25, 0.22), roughness=0.38, metallic=0.56
    )
    mat_gimbal = make_material(
        "BrushedAlloy", base_color=(0.68, 0.66, 0.60), roughness=0.30, metallic=0.48, coat=0.10
    )
    mat_cobalt = make_material(
        "CobaltAccent",
        base_color=(0.04, 0.11, 0.74),
        roughness=0.26,
        metallic=0.20,
        coat=0.35,
        emission=(0.08, 0.18, 0.92),
        emission_strength=0.32,
    )

    parts = []
    parts.append(create_chamfered_frame("OuterFrame", mat_ceramic))
    parts.append(create_mid_seam("MidSeam", mat_titanium))

    # Stepped inner dark titanium optical bezel
    parts.append(
        create_stepped_ring(
            "InnerBezel_Outer",
            r_outer=0.66,
            r_inner=0.57,
            depth=0.38,
            y_offset=0.0,
            segs=32,
            mat=mat_titanium,
            bevel_w=0.012,
        )
    )
    parts.append(
        create_stepped_ring(
            "InnerBezel_Accent",
            r_outer=0.585,
            r_inner=0.545,
            depth=0.29,
            y_offset=-0.015,
            segs=32,
            mat=mat_cobalt,
            bevel_w=0.008,
        )
    )

    # Tilted precision gimbal ring
    gimbal = create_stepped_ring(
        "InnerGimbal",
        r_outer=0.475,
        r_inner=0.415,
        depth=0.12,
        y_offset=0.0,
        segs=32,
        mat=mat_gimbal,
        bevel_w=0.011,
    )
    gimbal.rotation_euler = (math.radians(16), math.radians(-22), math.radians(8))
    parts.append(gimbal)

    parts.extend(create_radial_struts("RadialStrut", mat_graphite))
    parts.extend(create_side_fins("SideFin", mat_titanium))
    parts.extend(create_corner_pins("CornerPin", mat_graphite))
    parts.extend(create_central_core(mat_ceramic, mat_titanium, mat_cobalt))

    # Join all parts into one clean single-draw-call hero artifact
    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()

    hero = bpy.context.active_object
    hero.name = "HeroCore"

    # Apply resting architectural 3/4 pose directly into the mesh so:
    # 1. Cycles still render and Three.js rotation=(0,0,0) match 1:1 to the pixel
    # 2. The studio bake aligns naturally with the hero's resting orientation
    hero.rotation_euler = Euler((math.radians(13), math.radians(6), math.radians(-24)), "XYZ")
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Center bounding box at origin for balanced cursor-tilt pivot
    bbox_corners = [Vector(c) for c in hero.bound_box]
    center = sum(bbox_corners, Vector()) / 8.0
    hero.location = -center
    bpy.ops.object.transform_apply(location=True)

    poly_count = len(hero.data.polygons)
    tri_count = sum(len(p.vertices) - 2 for p in hero.data.polygons)
    print(f"[Model] Built HeroCore: {poly_count} polys, {tri_count} tris")
    return hero


def unwrap_uvs(obj):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(
        angle_limit=math.radians(62),
        island_margin=0.014,
        area_weight=0.0,
        correct_aspect=True,
        scale_to_bounds=True,
    )
    bpy.ops.object.mode_set(mode="OBJECT")
    print("[UV] Smart UV unwrapped HeroCore cleanly")


def setup_warm_studio_lighting():
    scene = bpy.context.scene

    # Soft warm paper studio world
    world = bpy.data.worlds.new("WarmStudioWorld")
    scene.world = world
    world.use_nodes = True
    wnodes = world.node_tree.nodes
    wlinks = world.node_tree.links
    wnodes.clear()
    bg = wnodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = (0.72, 0.70, 0.65, 1.0)
    bg.inputs["Strength"].default_value = 0.75
    wout = wnodes.new("ShaderNodeOutputWorld")
    wlinks.new(bg.outputs["Background"], wout.inputs["Surface"])

    def add_area(name, loc, target, energy, size, color):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.shape = "RECTANGLE"
        ldata.size = size[0]
        ldata.size_y = size[1]
        ldata.color = color
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        bpy.context.collection.objects.link(lobj)
        lobj.location = loc
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        return lobj

    # Warm soft key light (upper-left-front)
    add_area("KeyLight", (-3.2, -3.4, 3.0), (0, 0, 0), energy=180.0, size=(3.8, 3.8), color=(1.0, 0.95, 0.88))
    # Gentle neutral-cool fill light (right-front)
    add_area("FillLight", (3.6, -2.2, 1.1), (0, 0, 0), energy=80.0, size=(4.4, 3.2), color=(0.90, 0.94, 1.0))
    # Crisp warm rim light (top-back) to sculpt beveled edges
    add_area("RimLight", (1.2, 3.5, 2.8), (0, 0, 0), energy=190.0, size=(3.2, 2.0), color=(1.0, 0.97, 0.92))
    # Soft warm bounce from below so underside never crushes to pure black
    add_area("BounceLight", (0.0, -1.2, -3.4), (0, 0, 0), energy=55.0, size=(4.8, 4.8), color=(0.98, 0.94, 0.86))


def bake_textures(obj, out_dir, bake_size, ao_size, samples):
    scene = bpy.context.scene
    scene.cycles.samples = samples
    scene.render.bake.margin = 8
    scene.render.bake.margin_type = "EXTEND"
    scene.render.bake.use_clear = True

    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

    # 1. Bake Combined (soft warm studio lighting + diffuse + subtle glossy + emit)
    img_lit = bpy.data.images.new("HeroCore_BakedLit", width=bake_size, height=bake_size, alpha=False)
    img_lit.colorspace_settings.name = "sRGB"

    temp_nodes = []
    for mat in obj.data.materials:
        nodes = mat.node_tree.nodes
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = img_lit
        nodes.active = tex
        temp_nodes.append((mat, tex))

    scene.render.bake.use_pass_direct = True
    scene.render.bake.use_pass_indirect = True
    scene.render.bake.use_pass_diffuse = True
    scene.render.bake.use_pass_glossy = True
    scene.render.bake.use_pass_emit = True
    scene.render.bake.use_pass_transmission = False

    print(f"[Bake] Baking Combined warm studio lighting ({bake_size}x{bake_size}, {samples} samples)...")
    bpy.ops.object.bake(type="COMBINED")
    lit_path = os.path.join(out_dir, "hero-core-baked-lit.png")
    img_lit.filepath_raw = lit_path
    img_lit.file_format = "PNG"
    img_lit.save()
    print(f"[Bake] Saved {lit_path}")

    # 2. Bake Ambient Occlusion
    img_ao = bpy.data.images.new("HeroCore_BakedAO", width=ao_size, height=ao_size, alpha=False)
    img_ao.colorspace_settings.name = "Non-Color"
    for mat, tex in temp_nodes:
        tex.image = img_ao
        mat.node_tree.nodes.active = tex

    print(f"[Bake] Baking Ambient Occlusion ({ao_size}x{ao_size}, {samples} samples)...")
    bpy.ops.object.bake(type="AO")
    ao_path = os.path.join(out_dir, "hero-core-baked-ao.png")
    img_ao.filepath_raw = ao_path
    img_ao.file_format = "PNG"
    img_ao.save()
    print(f"[Bake] Saved {ao_path}")

    # Clean up temporary bake nodes
    for mat, tex in temp_nodes:
        mat.node_tree.nodes.remove(tex)

    return lit_path, ao_path


def render_matching_still(out_dir, still_size, samples):
    """
    Render a high-res transparent PNG from the exact camera position/FOV used in Three.js:
      Blender cam (0, -4.2, 0) looking at (0,0,0), vertical FOV 34 deg
      <=> Three.js PerspectiveCamera(34, 1, 0.1, 100) at (0, 0, 4.2) looking at (0,0,0)
    """
    scene = bpy.context.scene
    cam_data = bpy.data.cameras.new("HeroCam")
    cam_data.sensor_fit = "VERTICAL"
    cam_data.sensor_height = 24.0
    cam_data.lens = 24.0 / (2.0 * math.tan(math.radians(34.0) / 2.0))
    cam_obj = bpy.data.objects.new("HeroCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = (0.0, -4.6, 0.0)
    direction = Vector((0.0, 0.0, 0.0)) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam_obj

    scene.render.film_transparent = True
    scene.render.resolution_x = still_size
    scene.render.resolution_y = still_size
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.cycles.samples = samples

    still_path = os.path.join(out_dir, "hero-core-still.png")
    scene.render.filepath = still_path
    print(f"[Render] Rendering transparent still ({still_size}x{still_size}, {samples} samples)...")
    bpy.ops.render.render(write_still=True)
    print(f"[Render] Saved {still_path}")
    return still_path


def apply_baked_material_and_export_glb(obj, lit_path, ao_path, out_dir):
    """
    Replace multi-material slots with one clean glTF-ready PBR material backed by
    the Cycles-baked warm studio texture and baked AO texture, then export .glb.
    """
    mat = bpy.data.materials.new("HeroCore_BakedPBR")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.48
    bsdf.inputs["Metallic"].default_value = 0.14

    tex_lit = nodes.new("ShaderNodeTexImage")
    img_lit = bpy.data.images.load(lit_path)
    img_lit.colorspace_settings.name = "sRGB"
    tex_lit.image = img_lit

    tex_ao = nodes.new("ShaderNodeTexImage")
    img_ao = bpy.data.images.load(ao_path)
    img_ao.colorspace_settings.name = "Non-Color"
    tex_ao.image = img_ao

    # glTF 2.0 exporter recognizes a node group named "glTF Material Output" with an "Occlusion" input
    gltf_group = bpy.data.node_groups.new("glTF Material Output", "ShaderNodeTree")
    gltf_group.interface.new_socket(name="Occlusion", in_out="INPUT", socket_type="NodeSocketFloat")
    gltf_node = nodes.new("ShaderNodeGroup")
    gltf_node.node_tree = gltf_group

    links.new(tex_lit.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(tex_ao.outputs["Color"], gltf_node.inputs["Occlusion"])
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    obj.data.materials.clear()
    obj.data.materials.append(mat)
    for poly in obj.data.polygons:
        poly.material_index = 0

    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

    raw_glb = os.path.join(out_dir, "hero-core-raw.glb")
    bpy.ops.export_scene.gltf(
        filepath=raw_glb,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_image_format="AUTO",
        export_draco_mesh_compression_enable=False,
    )
    print(f"[Export] Exported raw GLB: {raw_glb}")
    return raw_glb


def main():
    args = parse_args()
    os.makedirs(args.out_dir, exist_ok=True)
    clear_scene()
    setup_cycles_gpu()
    hero = build_sculpture()
    unwrap_uvs(hero)
    setup_warm_studio_lighting()
    # Render the pristine high-res studio still BEFORE swapping to the baked material
    render_matching_still(args.out_dir, args.still_size, args.render_samples)
    # Bake warm studio lighting + AO onto clean UVs using Cycles GPU
    lit_path, ao_path = bake_textures(hero, args.out_dir, args.bake_size, args.ao_size, args.bake_samples)
    # Export clean single-mesh GLB ready for KTX2 + Draco optimization
    apply_baked_material_and_export_glb(hero, lit_path, ao_path, args.out_dir)


if __name__ == "__main__":
    main()
