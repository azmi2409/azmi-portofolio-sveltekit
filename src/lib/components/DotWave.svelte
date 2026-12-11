<script lang="ts">
	import { onMount } from 'svelte';

	// Monochrome pixel-dot terrain (three.js). A grid of square dots seen in perspective, lifted by
	// slow travelling waves and a ripple under a fine pointer. It renders at a fraction of the CSS
	// size and is scaled up with `image-rendering: pixelated`, so every dot lands on a hard pixel.
	// One colour (the host's `color`), alpha by depth. Loads three.js only when the host nears the
	// viewport and the browser is idle; draws while visible; one still frame for reduced motion.
	let {
		cols = 150,
		rows = 46,
		pixel = 3,
		class: className = ''
	}: { cols?: number; rows?: number; pixel?: number; class?: string } = $props();

	let host: HTMLDivElement;
	let ready = $state(false);

	const vertex = /* glsl */ `
		uniform float uTime;
		uniform float uDot;
		uniform vec2 uPointer;
		attribute vec2 aGrid;
		varying float vFade;
		void main() {
			vec3 p = position;
			float w = sin(aGrid.x * 6.2 + uTime * 0.55) * 0.18
				+ sin(aGrid.x * 13.0 - aGrid.y * 4.0 + uTime * 0.8) * 0.07
				+ cos(aGrid.y * 7.0 + uTime * 0.35) * 0.09;
			float d = distance(aGrid, uPointer);
			float ripple = sin(d * 38.0 - uTime * 5.0) * exp(-d * 9.0) * 0.16;
			p.y += w + ripple;
			vec4 mv = modelViewMatrix * vec4(p, 1.0);
			gl_Position = projectionMatrix * mv;
			gl_PointSize = uDot;
			vFade = smoothstep(0.0, 0.35, aGrid.y) * (0.35 + 0.65 * smoothstep(-1.0, 0.25, p.y));
		}
	`;

	const fragment = /* glsl */ `
		uniform vec3 uColor;
		varying float vFade;
		void main() {
			gl_FragColor = vec4(uColor, vFade);
		}
	`;

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const probe = document.createElement('canvas');
		if (!(probe.getContext('webgl2') ?? probe.getContext('webgl'))) return;

		let disposed = false;
		let cleanup = () => {};
		const near = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				near.disconnect();
				const idle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 150));
				idle(() => void import('three').then((THREE) => !disposed && start(THREE)));
			},
			{ rootMargin: '40% 0px' }
		);
		near.observe(host);

		function start(THREE: typeof import('three')) {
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

			const uniforms = {
				uTime: { value: 3 },
				uDot: { value: 1 },
				uPointer: { value: new THREE.Vector2(-9, -9) },
				uColor: { value: new THREE.Color() }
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
				uniforms.uTime.value += delta;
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
