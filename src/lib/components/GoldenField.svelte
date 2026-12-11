<script lang="ts">
	import { onMount } from 'svelte';

	// Decorative three.js scene: points laid out on the golden angle (phyllotaxis), breathing in
	// slow waves and rippling away from the pointer. With `mark`, the field gathers into KilatBot's
	// split lightning mark as `progress` (0–1) rises. It loads lazily, renders only while visible,
	// follows the active theme, and draws one still frame for reduced-motion users. Without WebGL
	// the host's own fallback (a slot) stays.
	let {
		count = 2400,
		mark = false,
		progress = 0,
		class: className = '',
		children
	}: {
		count?: number;
		mark?: boolean;
		progress?: number;
		class?: string;
		children?: import('svelte').Snippet;
	} = $props();

	let host: HTMLDivElement;
	let ready = $state(false);
	let setProgress: (value: number) => void = () => {};
	$effect(() => setProgress(progress));

	const vertex = /* glsl */ `
		uniform float uTime;
		uniform float uSize;
		uniform float uMorph;
		uniform vec2 uPointer;
		attribute float aRadius;
		attribute float aSeed;
		attribute vec3 aTarget;
		varying float vRadius;
		varying float vDepth;
		varying float vMorph;
		void main() {
			float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.25 - aSeed * 0.25, 0.0, 1.0));
			vec3 p = mix(position, aTarget, m);
			float wave = (sin(aRadius * 9.0 - uTime * 0.9) * 0.11
				+ sin(aRadius * 23.0 + aSeed * 6.2831 + uTime * 0.6) * 0.025) * (1.0 - m * 0.85);
			float d = distance(p.xy, uPointer);
			float ripple = exp(-d * d * 7.0) * 0.32;
			p.z += wave + ripple;
			vRadius = aRadius;
			vMorph = m;
			vec4 mv = modelViewMatrix * vec4(p, 1.0);
			vDepth = p.z;
			gl_PointSize = uSize * (0.55 + aSeed * 0.75) * (1.0 + ripple * 2.4) / -mv.z;
			gl_Position = projectionMatrix * mv;
		}
	`;

	const fragment = /* glsl */ `
		uniform vec3 uSignal;
		uniform vec3 uInk;
		uniform float uAlpha;
		varying float vRadius;
		varying float vDepth;
		varying float vMorph;
		void main() {
			float d = length(gl_PointCoord - 0.5);
			if (d > 0.5) discard;
			float glow = smoothstep(0.5, 0.0, d);
			vec3 color = mix(uSignal, uInk, smoothstep(0.15, 1.0, vRadius) * (1.0 - vMorph));
			color += clamp(vDepth, 0.0, 0.4) * 0.6;
			float fade = mix(1.0 - smoothstep(0.72, 1.0, vRadius), 1.0, vMorph);
			gl_FragColor = vec4(color, glow * fade * uAlpha);
		}
	`;

	// KilatBot mark (kilat.host /assets/kilat-mark.svg, viewBox 0 0 100 100): two halves of a
	// lightning bolt, each closed by an arc of the same circle. Points are sampled inside the halves.
	const HALVES = [
		[
			[52.19, 5.55],
			[33.69, 54.0],
			[54.69, 54.0],
			[39.68, 93.29]
		],
		[
			[47.81, 94.45],
			[66.31, 46.0],
			[45.31, 46.0],
			[60.32, 6.71]
		]
	];
	// Each half is the part of the circle (r 44.5 around 50,50) on one side of its bolt edge:
	// the first half lies left of its edge, the second right of it.
	function edgeX(y: number, half: number[][]) {
		for (let i = 0; i < half.length - 1; i++) {
			const [x1, y1] = half[i];
			const [x2, y2] = half[i + 1];
			if (y1 !== y2 && (y - y1) * (y - y2) <= 0) return x1 + ((y - y1) * (x2 - x1)) / (y2 - y1);
		}
		return null;
	}
	function insideHalf(x: number, y: number, index: number) {
		const dx = x - 50;
		const dy = y - 50;
		if (dx * dx + dy * dy > 44.5 * 44.5) return false;
		const edge = edgeX(y, HALVES[index]);
		if (edge === null) return false;
		return index === 0 ? x < edge : x > edge;
	}
	function markTargets(n: number) {
		const out = new Float32Array(n * 3);
		let filled = 0;
		let seed = 7;
		const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
		while (filled < n) {
			const x = rand() * 100;
			const y = rand() * 100;
			if (!insideHalf(x, y, filled % 2)) continue;
			// Map the 100×100 mark onto the field's scale; flip y for GL; a thin depth spread.
			out[filled * 3] = ((x - 50) / 50) * 1.15;
			out[filled * 3 + 1] = ((50 - y) / 50) * 1.15;
			out[filled * 3 + 2] = (rand() - 0.5) * 0.06;
			filled++;
		}
		return out;
	}

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const probe = document.createElement('canvas');
		if (!(probe.getContext('webgl2') ?? probe.getContext('webgl'))) return;

		let disposed = false;
		let cleanup = () => {};

		// Fetch three.js only once the field nears the viewport, and after the page is idle.
		const near = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				near.disconnect();
				const idle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 200));
				idle(() => void import('#lib/three.ts').then(start));
			},
			{ rootMargin: '50% 0px' }
		);
		near.observe(host);

		function start(THREE: typeof import('#lib/three.ts')) {
			if (disposed) return;
			const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
			renderer.domElement.setAttribute('aria-hidden', 'true');
			host.append(renderer.domElement);

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 20);
			camera.position.set(0, 0, 3.4);

			// Golden angle ≈ 137.5°; sqrt spacing gives each point equal area.
			const golden = Math.PI * (3 - Math.sqrt(5));
			const positions = new Float32Array(count * 3);
			const radii = new Float32Array(count);
			const seeds = new Float32Array(count);
			for (let i = 0; i < count; i++) {
				const r = Math.sqrt((i + 0.5) / count);
				positions[i * 3] = Math.cos(i * golden) * r * 1.618;
				positions[i * 3 + 1] = Math.sin(i * golden) * r * 1.618;
				radii[i] = r;
				seeds[i] = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) || 0.5;
			}
			const geometry = new THREE.BufferGeometry();
			geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
			geometry.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1));
			geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
			geometry.setAttribute(
				'aTarget',
				new THREE.BufferAttribute(mark ? markTargets(count) : positions.slice(), 3)
			);

			const uniforms = {
				uTime: { value: 0 },
				uSize: { value: 26 * renderer.getPixelRatio() },
				uMorph: { value: 0 },
				uPointer: { value: new THREE.Vector2(9, 9) },
				uSignal: { value: new THREE.Color() },
				uInk: { value: new THREE.Color() },
				uAlpha: { value: 1 }
			};
			const material = new THREE.ShaderMaterial({
				uniforms,
				vertexShader: vertex,
				fragmentShader: fragment,
				transparent: true,
				depthWrite: false
			});
			const points = new THREE.Points(geometry, material);
			const restTilt = mark ? -0.55 : -0.95;
			points.rotation.set(restTilt, 0, mark ? 0 : 0.35);
			scene.add(points);

			let morph = 0;
			let morphTarget = 0;
			setProgress = (value) => {
				morphTarget = Math.max(0, Math.min(1, value));
				if (!running) {
					morph = morphTarget;
					render();
				}
			};

			function applyTheme() {
				const style = getComputedStyle(host);
				const light = document.documentElement.classList.contains('light');
				uniforms.uSignal.value.set(style.getPropertyValue('--signal').trim() || '#6ea8ff');
				uniforms.uInk.value.set(style.getPropertyValue('--foreground').trim() || '#ededeb');
				uniforms.uAlpha.value = light ? 0.85 : 0.9;
				material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
				material.needsUpdate = true;
				if (!running) render();
			}

			const pointer = new THREE.Vector2(9, 9);
			const target = new THREE.Vector2(9, 9);
			const ray = new THREE.Raycaster();
			const plane = new THREE.Plane();
			const hit = new THREE.Vector3();
			const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

			function onPointer(event: PointerEvent) {
				if (event.pointerType === 'touch') return;
				const bounds = host.getBoundingClientRect();
				const ndc = new THREE.Vector2(
					((event.clientX - bounds.left) / bounds.width) * 2 - 1,
					-((event.clientY - bounds.top) / bounds.height) * 2 + 1
				);
				tilt.tx = ndc.y * 0.12;
				tilt.ty = ndc.x * 0.18;
				ray.setFromCamera(ndc, camera);
				points.updateMatrixWorld();
				plane.setFromNormalAndCoplanarPoint(
					new THREE.Vector3(0, 0, 1).applyQuaternion(points.quaternion),
					points.position
				);
				if (ray.ray.intersectPlane(plane, hit)) {
					const local = points.worldToLocal(hit.clone());
					target.set(local.x, local.y);
				}
			}
			function onLeave() {
				target.set(9, 9);
				tilt.tx = tilt.ty = 0;
			}
			const pointerHost = host.closest('[data-field-host]') ?? host;
			pointerHost.addEventListener('pointermove', onPointer as EventListener);
			pointerHost.addEventListener('pointerleave', onLeave);

			function resize() {
				const { width, height } = host.getBoundingClientRect();
				if (!width || !height) return;
				renderer.setSize(width, height, false);
				camera.aspect = width / height;
				camera.updateProjectionMatrix();
				if (!running) render();
			}

			let last = 0;
			let running = false;
			let frame = 0;
			let visible = false;

			function render() {
				uniforms.uMorph.value = morph;
				// Face the camera as the mark forms, so it reads flat and upright.
				points.rotation.x = restTilt * (1 - morph) + tilt.x;
				renderer.render(scene, camera);
			}
			function tick() {
				const now = performance.now();
				const delta = Math.min((now - last) / 1000, 0.05);
				last = now;
				uniforms.uTime.value += delta;
				morph += (morphTarget - morph) * Math.min(1, delta * 4);
				pointer.lerp(target, 1 - Math.pow(0.002, delta));
				uniforms.uPointer.value.copy(pointer);
				tilt.x += (tilt.tx - tilt.x) * Math.min(1, delta * 3);
				tilt.y += (tilt.ty - tilt.y) * Math.min(1, delta * 3);
				points.rotation.y = tilt.y;
				if (!mark) points.rotation.z += delta * 0.04;
				render();
				frame = requestAnimationFrame(tick);
			}
			function sync() {
				const shouldRun = visible && !reduced.matches && document.visibilityState === 'visible';
				if (shouldRun === running) return;
				running = shouldRun;
				if (running) {
					last = performance.now();
					frame = requestAnimationFrame(tick);
				} else {
					cancelAnimationFrame(frame);
					morph = morphTarget;
					render();
				}
			}

			const resizeObserver = new ResizeObserver(resize);
			resizeObserver.observe(host);
			const visibility = new IntersectionObserver(([entry]) => {
				visible = entry.isIntersecting;
				sync();
			});
			visibility.observe(host);
			const themeObserver = new MutationObserver(applyTheme);
			themeObserver.observe(document.documentElement, {
				attributes: true,
				attributeFilter: ['class', 'data-theme']
			});
			document.addEventListener('visibilitychange', sync);
			reduced.addEventListener('change', sync);

			resize();
			applyTheme();
			uniforms.uTime.value = 2.4;
			setProgress(progress);
			render();
			ready = true;

			cleanup = () => {
				running = false;
				setProgress = () => {};
				cancelAnimationFrame(frame);
				resizeObserver.disconnect();
				visibility.disconnect();
				themeObserver.disconnect();
				document.removeEventListener('visibilitychange', sync);
				reduced.removeEventListener('change', sync);
				pointerHost.removeEventListener('pointermove', onPointer as EventListener);
				pointerHost.removeEventListener('pointerleave', onLeave);
				geometry.dispose();
				material.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		}

		return () => {
			disposed = true;
			near.disconnect();
			cleanup();
		};
	});
</script>

<div bind:this={host} class="golden-field {className}" class:ready aria-hidden="true">
	{#if !ready}{@render children?.()}{/if}
</div>

<style>
	.golden-field {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}
	.golden-field :global(canvas) {
		display: block;
		width: 100%;
		height: 100%;
		opacity: 0;
		transition: opacity 1.2s var(--ease-out);
	}
	.golden-field.ready :global(canvas) {
		opacity: 1;
	}
</style>
