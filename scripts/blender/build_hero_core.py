"""Blender 4.2 LTS, glTF Transform 4.5 and KTX Software 4.4:

blender -b -P scripts/blender/build_hero_core.py -- --out-dir /tmp/core
cd /tmp/core
gltf-transform uastc raw.glb baked.glb --level 3 --rdo --rdo-lambda 1.5 --zstd 18
gltf-transform draco baked.glb hero-core.glb --quantize-texcoord 14
convert still.png -quality 92 hero-core-still.webp
for size in 400 680; do convert still.png -resize $size -quality 90 hero-core-$size.webp; done
"""

import argparse
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector


def setup_cycles():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for backend in ("OPTIX", "CUDA"):
        devices = prefs.get_devices_for_type(backend)
        if any(d.type == backend for d in devices):
            prefs.compute_device_type = backend
            for device in devices:
                device.use = device.type == backend
                if device.use:
                    print(f"Cycles: {device.name} ({backend})")
            scene.cycles.device = "GPU"
            break
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 6
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.render.film_transparent = True


def material(name, color, roughness, metallic, coat=0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    inputs = mat.node_tree.nodes["Principled BSDF"].inputs
    inputs["Base Color"].default_value = (*color, 1)
    inputs["Roughness"].default_value = roughness
    inputs["Metallic"].default_value = metallic
    inputs["Coat Weight"].default_value = coat
    inputs["Coat Roughness"].default_value = 0.08
    return mat


def satin():
    mat = material("Satin aluminium", (0.78, 0.76, 0.71), 0.33, 0.83)
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    # Long, fine tool marks break up the reflected softbox, not the base colour.
    scale = nodes.new("ShaderNodeVectorMath")
    scale.operation = "MULTIPLY"
    scale.inputs[1].default_value = (2, 12, 210)
    grain = nodes.new("ShaderNodeTexNoise")
    grain.inputs["Scale"].default_value = 1.0
    grain.inputs["Detail"].default_value = 2.0
    finish = nodes.new("ShaderNodeMapRange")
    finish.inputs["To Min"].default_value = 0.23
    finish.inputs["To Max"].default_value = 0.43
    links.new(nodes.new("ShaderNodeTexCoord").outputs["Object"], scale.inputs[0])
    links.new(scale.outputs[0], grain.inputs["Vector"])
    links.new(grain.outputs["Fac"], finish.inputs["Value"])
    links.new(finish.outputs[0], nodes["Principled BSDF"].inputs["Roughness"])
    return mat


def sapphire():
    mat = material("Sapphire", (0, 0, 0), 0.12, 0.34, 1.0)
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    # Blue absorption at the crown, transmitted light collecting at the lower edge.
    height = nodes.new("ShaderNodeSeparateXYZ")
    ramp = nodes.new("ShaderNodeValToRGB")
    stops = ramp.color_ramp.elements
    stops[0].color = (0.004, 0.016, 0.28, 1)
    stops.new(0.16).color = (0.008, 0.22, 1, 1)
    stops.new(0.32).color = (0.012, 0.045, 0.81, 1)
    stops.new(0.60).color = (0.001, 0.003, 0.03, 1)
    stops[-1].color = (0.003, 0.012, 0.14, 1)
    ramp.color_ramp.interpolation = "EASE"
    links.new(nodes.new("ShaderNodeTexCoord").outputs["Object"], height.inputs[0])
    remap = nodes.new("ShaderNodeMapRange")
    remap.inputs["From Min"].default_value = -0.333
    remap.inputs["From Max"].default_value = 0.333
    links.new(height.outputs["Z"], remap.inputs[0])
    links.new(remap.outputs[0], ramp.inputs[0])
    shader = nodes["Principled BSDF"].inputs
    links.new(ramp.outputs[0], shader["Base Color"])
    links.new(ramp.outputs[0], shader["Emission Color"])
    shader["Emission Strength"].default_value = 0.32
    return mat


def profile(name, sections, segments=80, square_rows=()):
    """Sweep a closed section around Y. Each row specifies radius, depth and outgoing finish."""
    verts, faces = [], []
    for row, (radius, depth, _) in enumerate(sections):
        for i in range(segments):
            a = math.tau * i / segments
            x, z = math.cos(a), math.sin(a)
            r = radius
            if row in square_rows:
                r /= (abs(x) ** 5 + abs(z) ** 5) ** 0.2
            verts.append((r * x, depth, r * z))
            j = (i + 1) % segments
            start = row * segments
            end = ((row + 1) % len(sections)) * segments
            faces.append((start + i, start + j, end + j, end + i))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    for _, _, mat in sections:
        mesh.materials.append(mat)
    for face in mesh.polygons:
        face.material_index = face.index // segments
        face.use_smooth = True
    mesh.set_sharp_from_angle(angle=math.radians(43))
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def housing(alloy, chrome, graphite):
    # Flat machined face between eased shoulders, a diamond-cut lip and a recessed seam.
    profile(
        "Housing",
        [
            (1.007, -0.140, alloy),
            (1.003, -0.169, alloy),
            (0.990, -0.198, alloy),
            (0.966, -0.220, alloy),
            (0.939, -0.233, alloy),
            (0.908, -0.237, alloy),
            (0.885, -0.237, alloy),
            (0.758, -0.237, alloy),
            (0.743, -0.234, chrome),
            (0.719, -0.214, graphite),
            (0.717, 0.204, graphite),
            (0.950, 0.204, graphite),
            (0.982, 0.192, alloy),
            (1.003, 0.161, alloy),
            (1.007, 0.130, alloy),
            (1.007, 0.048, chrome),
            (0.994, 0.034, graphite),
            (0.984, 0.034, graphite),
            (0.984, -0.030, graphite),
            (0.994, -0.030, chrome),
            (1.007, -0.044, alloy),
        ],
        segments=96,
        square_rows=(*range(7), *range(11, 21)),
    )
    for x in (-0.752, 0.752):
        for z in (-0.752, 0.752):
            pin = profile(
                "Socket",
                [
                    (0.055, -0.236, graphite),
                    (0.052, -0.240, graphite),
                    (0.043, -0.240, chrome),
                    (0.038, -0.246, alloy),
                    (0.022, -0.246, graphite),
                    (0.018, -0.241, graphite),
                    (0.001, -0.241, graphite),
                    (0.001, -0.236, graphite),
                ],
                segments=20,
            )
            pin.location = (x, 0, z)


def dial(chrome, graphite, blue):
    enamel = material("Dial enamel", (0.012, 0.014, 0.021), 0.41, 0.10)
    paint = material("Ivory inlay", (0.74, 0.72, 0.66), 0.44, 0.0)
    profile(
        "Bezel",
        [
            (0.718, -0.200, graphite),
            (0.702, -0.220, graphite),
            (0.689, -0.221, chrome),
            (0.682, -0.229, chrome),
            (0.669, -0.229, graphite),
            (0.656, -0.222, enamel),
            (0.568, -0.222, graphite),
            (0.557, -0.216, chrome),
            (0.540, -0.180, blue),
            (0.534, -0.162, graphite),
            (0.534, 0.185, graphite),
            (0.718, 0.185, graphite),
        ],
    )
    # Recessed dark well gives the gimbal a grounded shadow.
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=64, radius=0.55, depth=0.04, rotation=(math.pi / 2, 0, 0), location=(0, 0.18, 0)
    )
    bpy.context.object.data.materials.append(graphite)
    for i in range(60):
        a = math.tau * i / 60
        length = 0.056 if i % 5 == 0 else 0.026
        radius = 0.641 - length / 2
        bpy.ops.mesh.primitive_plane_add(
            size=1, location=(radius * math.sin(a), -0.223, radius * math.cos(a))
        )
        index = bpy.context.object
        index.rotation_euler = (math.pi / 2, a, 0)
        index.scale = (0.024 if i == 0 else 0.010, length, 1)
        index.data.materials.append(blue if i == 0 else paint)


def optic(alloy, chrome, graphite, blue):
    ring = profile(
        "Gimbal",
        [
            (0.488, -0.054, chrome),
            (0.484, -0.067, alloy),
            (0.470, -0.078, alloy),
            (0.459, -0.080, alloy),
            (0.424, -0.080, chrome),
            (0.404, -0.065, graphite),
            (0.400, -0.058, graphite),
            (0.400, 0.020, graphite),
            (0.488, 0.020, alloy),
        ],
    )
    ring.rotation_euler = (math.radians(-9), 0, math.radians(8))
    profile(
        "Retainer",
        [
            (0.372, -0.092, graphite),
            (0.36, -0.117, chrome),
            (0.354, -0.12, blue),
            (0.336, -0.12, chrome),
            (0.329, -0.118, graphite),
            (0.314, -0.098, graphite),
            (0.314, 0.165, graphite),
            (0.372, 0.165, graphite),
        ],
    )
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=0.333)
    lens = bpy.context.object
    lens.name = "Cobalt optic"
    lens.scale.y = 0.88
    lens.data.materials.append(sapphire())
    bpy.ops.object.shade_smooth()


def build_sculpture():
    alloy = satin()
    chrome = material("Polished titanium", (0.87, 0.88, 0.92), 0.16, 0.96)
    graphite = material("Graphite", (0.036, 0.041, 0.052), 0.32, 0.64)
    blue = material("Optical cobalt", (0.009, 0.035, 0.68), 0.18, 0.46, 1.0)
    housing(alloy, chrome, graphite)
    dial(chrome, graphite, blue)
    optic(alloy, chrome, graphite, blue)

    bpy.ops.object.select_all(action="SELECT")
    bpy.context.view_layer.objects.active = bpy.data.objects["Housing"]
    bpy.ops.object.join()
    hero = bpy.context.object
    hero.name = "HeroCore"
    bpy.ops.object.material_slot_remove_unused()
    hero.rotation_euler = tuple(map(math.radians, (-13, 3, -27)))
    bpy.ops.object.transform_apply(rotation=True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(
        angle_limit=math.radians(58), island_margin=0.008, scale_to_bounds=True
    )
    bpy.ops.object.mode_set(mode="OBJECT")
    print(f"HeroCore: {len(hero.data.loop_triangles)} triangles")
    return hero


def studio(scene):
    scene.world = bpy.data.worlds.new("Studio")
    scene.world.color = (0.14, 0.15, 0.18)

    def softbox(name, pos, energy, width, height, color):
        light = bpy.data.lights.new(name, "AREA")
        light.shape = "RECTANGLE"
        light.size, light.size_y = width, height
        light.energy, light.color = energy, color
        box = bpy.data.objects.new(name, light)
        scene.collection.objects.link(box)
        box.location = pos
        box.rotation_euler = (-Vector(pos)).to_track_quat("-Z", "Y").to_euler()

    softbox("Silk", (-3.5, -2.4, 3.6), 210, 4.2, 2.6, (1, 0.95, 0.86))
    softbox("Strip", (3.0, 1.4, 1.8), 180, 0.65, 4.2, (0.84, 0.92, 1))
    softbox("Kicker", (-3.2, 0.7, 0.3), 45, 0.18, 2.6, (0.86, 0.90, 1))
    softbox("Bounce", (1.2, -2.0, -3.6), 125, 4.0, 1.0, (1, 0.95, 0.86))
    softbox("Edge", (-2.4, 2.5, -1.1), 160, 1.2, 3.0, (1, 0.97, 0.89))

    camera = bpy.data.cameras.new("HeroCam")
    camera.angle = math.radians(34)
    scene.camera = bpy.data.objects.new(camera.name, camera)
    scene.collection.objects.link(scene.camera)
    scene.camera.location = (0, -4.6, 0)
    scene.camera.rotation_euler = (math.pi / 2, 0, 0)


def bake(hero, kind, size, path):
    scene = bpy.context.scene
    lit = kind == "COMBINED"
    image = bpy.data.images.new(kind, size, size, alpha=False, float_buffer=lit)
    if not lit:
        image.colorspace_settings.name = "Non-Color"
    scene.render.bake.view_from = "ACTIVE_CAMERA" if lit else "ABOVE_SURFACE"
    targets = []
    for mat in hero.data.materials:
        nodes = mat.node_tree.nodes
        target = nodes.new("ShaderNodeTexImage")
        target.image = image
        nodes.active = target
        targets.append((nodes, target))
    bpy.ops.object.bake(type=kind, margin=8, margin_type="EXTEND")
    for nodes, target in targets:
        nodes.remove(target)

    if lit:
        # Apply the still's AgX highlight roll-off once, before encoding the atlas as sRGB.
        scene.render.image_settings.color_mode = "RGB"
        image.save_render(str(path), scene=scene)
    else:
        image.save(filepath=str(path))
    return bpy.data.images.load(str(path))


def export(hero, folder):
    lit = bake(hero, "COMBINED", 2048, folder / "studio.png")
    ao = bake(hero, "AO", 1024, folder / "ao.png")
    ao.colorspace_settings.name = "Non-Color"
    mat = material("Studio", (1, 1, 1), 0.4, 0)
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    texture = nodes.new("ShaderNodeTexImage")
    texture.image = lit
    links.new(texture.outputs["Color"], nodes["Principled BSDF"].inputs["Base Color"])
    group = bpy.data.node_groups.new("glTF Material Output", "ShaderNodeTree")
    group.interface.new_socket(name="Occlusion", in_out="INPUT", socket_type="NodeSocketFloat")
    output = nodes.new("ShaderNodeGroup")
    output.node_tree = group
    occlusion = nodes.new("ShaderNodeTexImage")
    occlusion.image = ao
    links.new(occlusion.outputs["Color"], output.inputs["Occlusion"])
    hero.data.materials.clear()
    hero.data.materials.append(mat)
    bpy.ops.export_scene.gltf(
        filepath=str(folder / "raw.glb"), use_selection=True, export_format="GLB"
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-dir", type=Path, required=True)
    parser.add_argument("--preview", action="store_true")
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :])
    args.out_dir.mkdir(exist_ok=True, parents=True)
    setup_cycles()
    hero = build_sculpture()
    scene = bpy.context.scene
    studio(scene)
    scene.render.resolution_x = scene.render.resolution_y = 720 if args.preview else 1200
    scene.cycles.samples = 16 if args.preview else 192
    scene.render.filepath = str(args.out_dir / "still.png")
    bpy.ops.render.render(write_still=True)
    if not args.preview:
        bpy.ops.wm.save_as_mainfile(filepath=str(args.out_dir / "HeroCore.blend"))
        export(hero, args.out_dir)


if __name__ == "__main__":
    main()
