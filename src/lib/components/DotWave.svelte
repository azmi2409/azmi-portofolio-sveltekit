<script lang="ts">
	import { onMount } from 'svelte';
	import { fx } from '#lib/fx.svelte.ts';
	import { inTurn, whenEngaged } from '#lib/engaged.ts';

	// Monochrome pixel-dot terrain (three.js). A grid of square dots seen in perspective, lifted by
	// slow travelling waves and a ripple under a fine pointer. It renders at a fraction of the CSS
	// size and is scaled up with `image-rendering: pixelated`, so every dot lands on a hard pixel.
	// One colour (the host's `color`), alpha by depth. Loads three.js only when the host nears the
	// viewport and the browser is idle; draws while visible; one still frame for reduced motion.
	// `shape` raises the dots inside a mark into a bright plateau; they scatter under the pointer.
	// `at` is the mark's horizontal centre across the field (0–1).
	let {
		cols = 150,
		rows = 46,
		pixel = 3,
		shape,
		at = 0.5,
		class: className = ''
	}: {
		cols?: number;
		rows?: number;
		pixel?: number;
		shape?: keyof typeof shapes;
		at?: number;
		class?: string;
	} = $props();

	// 100×100 SVG paths, drawn in a square screen box centred at `at` across the field.
	const shapes = {
		bolt: 'M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5ZM49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z',
		play: 'M28 14 84 50 28 86Z'
	};

	let host: HTMLDivElement;
	let ready = $state(false);

	const vertex = /* glsl */ `
		uniform float uTime;
		uniform float uDot;
		uniform vec2 uPointer;
		uniform float uForm;
		uniform float uShaped;
		uniform float uCharge;
		attribute vec2 aGrid;
		attribute float aMask;
		varying float vFade;
		void main() {
			vec3 p = position;
			float w = sin(aGrid.x * 6.2 + uTime * 0.55) * 0.18
				+ sin(aGrid.x * 13.0 - aGrid.y * 4.0 + uTime * 0.8) * 0.07
				+ cos(aGrid.y * 7.0 + uTime * 0.35) * 0.09;
			float d = distance(aGrid, uPointer);
			float ripple = sin(d * 38.0 - uTime * 5.0) * exp(-d * 9.0) * 0.16;
			float m = aMask * uForm * smoothstep(0.03, 0.14, d);
			p.y += (w * (1.0 + uCharge * 1.4) + ripple) * (1.0 - m) + m * 0.3;
			vec4 mv = modelViewMatrix * vec4(p, 1.0);
			gl_Position = projectionMatrix * mv;
			gl_PointSize = uDot;
			float fade = smoothstep(0.0, 0.35, aGrid.y) * (0.35 + 0.65 * smoothstep(-1.0, 0.25, p.y));
			vFade = mix(fade * (1.0 - uShaped * 0.5), 1.0, m) * (1.0 + uCharge * 0.7);
		}
	`;

	const fragment = /* glsl */ `
		uniform vec3 uColor;
		uniform float uCharge;
		varying float vFade;
		void main() {
			gl_FragColor = vec4(mix(uColor, vec3(0.45, 0.6, 1.0), uCharge), min(vFade, 1.0));
		}
	`;

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		let disposed = false;
		let cleanup = () => {};
		// Load once the field is near the viewport and the visitor has interacted; see engaged.ts.
		const near = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				near.disconnect();
				void whenEngaged()
					.then(() => import('three'))
					.then((THREE) => inTurn(() => !disposed && start(THREE)));
			},
			{ rootMargin: '40% 0px' }
		);
		near.observe(host);

		function start(THREE: typeof import('three')) {
			const probe = document.createElement('canvas');
			if (!(probe.getContext('webgl2') ?? probe.getContext('webgl'))) return;
			const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
			renderer.setPixelRatio(1 / pixel);
			renderer.domElement.setAttribute('aria-hidden', 'true');
			host.append(renderer.domElement);

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
			camera.position.set(0, 1.25, 4.2);
			camera.lookAt(0, -0.15, 0);

			// Rows run from far (y=1) to near (y=0); spread widens toward the viewer.
			const count = cols * rows;
			const positions = new Float32Array(count * 3);
			const grid = new Float32Array(count * 2);
			for (let r = 0; r < rows; r++) {
				const v = r / (rows - 1);
				for (let c = 0; c < cols; c++) {
					const u = c / (cols - 1);
					const i = r * cols + c;
					positions[i * 3] = (u - 0.5) * 7.2;
					positions[i * 3 + 1] = -0.4;
					positions[i * 3 + 2] = (v - 0.5) * 5.2;
					grid[i * 2] = u;
					grid[i * 2 + 1] = v;
				}
			}
			const geometry = new THREE.BufferGeometry();
			geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
			geometry.setAttribute('aGrid', new THREE.BufferAttribute(grid, 2));
			const mask = new THREE.BufferAttribute(new Float32Array(count), 1);
			geometry.setAttribute('aMask', mask);

			// Project each dot (at its raised height, -0.4 + 0.3) to the screen and keep those inside the mark,
			// so the logo keeps its true proportions whatever the perspective or aspect ratio.
			const shapePath = shape ? new Path2D(shapes[shape]) : null;
			const ctx = shapePath && document.createElement('canvas').getContext('2d');
			const probePoint = new THREE.Vector3();
			// An off-centre mark sits beside the copy; on narrow fields the copy covers it, so skip it.
			function updateMask(width: number, height: number) {
				if (!ctx || !shapePath) return;
				if (at !== 0.5 && width < 640) {
					mask.array.fill(0);
					mask.needsUpdate = true;
					return;
				}
				const size = Math.min(height * 0.64, width * 0.42);
				const left = at * width - size / 2;
				// The plane only covers the lower part of the field (its horizon is about a third down).
				const top = height * 0.95 - size;
				camera.updateMatrixWorld();
				for (let i = 0; i < count; i++) {
					probePoint.set(positions[i * 3], -0.1, positions[i * 3 + 2]).project(camera);
					const x = (((probePoint.x + 1) / 2) * width - left) / size;
					const y = (((1 - probePoint.y) / 2) * height - top) / size;
					mask.array[i] = ctx.isPointInPath(shapePath, x * 100, y * 100) ? 1 : 0;
				}
				mask.needsUpdate = true;
			}

			const uniforms = {
				uTime: { value: 3 },
				uDot: { value: 1 },
				uPointer: { value: new THREE.Vector2(-9, -9) },
				uColor: { value: new THREE.Color() },
				// The mark rises once on first view; reduced motion shows it formed.
				uForm: { value: shape && reduced.matches ? 1 : 0 },
				uShaped: { value: shape ? 1 : 0 },
				uCharge: { value: 0 }
			};
			const material = new THREE.ShaderMaterial({
				uniforms,
				vertexShader: vertex,
				fragmentShader: fragment,
				transparent: true,
				depthWrite: false
			});
			scene.add(new THREE.Points(geometry, material));

			function applyColor() {
				uniforms.uColor.value.set(getComputedStyle(host).color);
				if (!running) render();
			}

			// Pointer → grid coordinates by projecting each candidate row is overkill; map screen
			// x to u and screen y (bottom = near) to v, which reads right for a ground plane.
			const pointer = new THREE.Vector2(-9, -9);
			const target = new THREE.Vector2(-9, -9);
			const pointerHost = host.parentElement ?? host;
			function onPointer(event: PointerEvent) {
				if (event.pointerType === 'touch') return;
				const b = host.getBoundingClientRect();
				target.set((event.clientX - b.left) / b.width, 1 - (event.clientY - b.top) / b.height);
				if (pointer.x < -1) pointer.copy(target);
			}
			function onLeave() {
				target.set(-9, -9);
				pointer.set(-9, -9);
			}
			pointerHost.addEventListener('pointermove', onPointer as EventListener);
			pointerHost.addEventListener('pointerleave', onLeave);

			function resize() {
				const { width, height } = host.getBoundingClientRect();
				if (!width || !height) return;
				renderer.setSize(width, height, false);
				camera.aspect = width / height;
				camera.updateProjectionMatrix();
				updateMask(width, height);
				if (!running) render();
			}

			let running = false;
			let visible = false;
			let frame = 0;
			let last = 0;
			function render() {
				renderer.render(scene, camera);
			}
			function tick() {
				const now = performance.now();
				const delta = Math.min((now - last) / 1000, 0.05);
				last = now;
				// Night in Jakarta slows the field; a lightning strike charges it.
				uniforms.uTime.value += delta * (fx.night ? 0.35 : 1);
				const ease = 1 - Math.pow(0.02, delta);
				uniforms.uCharge.value += ((fx.charged ? 1 : 0) - uniforms.uCharge.value) * ease;
				if (shape) uniforms.uForm.value = Math.min(1, uniforms.uForm.value + delta * 0.6);
				if (target.x > -1) pointer.lerp(target, 1 - Math.pow(0.01, delta));
				uniforms.uPointer.value.copy(pointer);
				render();
				frame = requestAnimationFrame(tick);
			}
			function sync() {
				const run = visible && !reduced.matches && document.visibilityState === 'visible';
				if (run === running) return;
				running = run;
				if (running) {
					last = performance.now();
					frame = requestAnimationFrame(tick);
				} else {
					cancelAnimationFrame(frame);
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
			const themeObserver = new MutationObserver(applyColor);
			themeObserver.observe(document.documentElement, {
				attributes: true,
				attributeFilter: ['class']
			});
			document.addEventListener('visibilitychange', sync);
			reduced.addEventListener('change', sync);

			resize();
			applyColor();
			render();
			ready = true;

			cleanup = () => {
				running = false;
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

<div bind:this={host} class="dot-wave {className}" class:ready aria-hidden="true"></div>

<style>
	.dot-wave {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
	}
	.dot-wave :global(canvas) {
		display: block;
		width: 100%;
		height: 100%;
		image-rendering: pixelated;
		opacity: 0;
		transition: opacity 900ms ease;
	}
	.dot-wave.ready :global(canvas) {
		opacity: 1;
	}
</style>
