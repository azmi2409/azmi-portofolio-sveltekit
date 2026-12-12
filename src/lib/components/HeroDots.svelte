<script lang="ts">
	import { onMount } from 'svelte';
	import { fx } from '#lib/fx.svelte.ts';
	import { inTurn, whenEngaged } from '#lib/engaged.ts';

	// Flat field of pixel dots behind the hero (three.js). Dots breathe in a slow diagonal wave and
	// part around a fine pointer like a magnet, then settle back. Colour follows the host's `color`.
	// Loads three.js on idle, draws only while visible, one still frame under reduced motion.
	let { class: className = '', gap = 14 }: { class?: string; gap?: number } = $props();

	let host: HTMLDivElement;
	let ready = $state(false);

	const vertex = /* glsl */ `
		uniform float uTime;
		uniform vec2 uPointer;
		uniform vec2 uSize;
		uniform float uDot;
		uniform float uCharge;
		varying float vAlpha;
		void main() {
			vec2 p = position.xy;
			vec2 uv = p / uSize;
			float wave = sin(uv.x * 9.0 + uv.y * 5.0 - uTime * 0.7) * 0.5 + 0.5;
			vec2 toward = p - uPointer;
			float d = length(toward);
			float push = exp(-d * d / 26000.0);
			p += normalize(toward + 0.0001) * push * 26.0;
			gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
			gl_PointSize = uDot * (1.0 + push * 1.6 + uCharge * 0.6);
			// Fade toward the top-left so the name stays legible; brighten near the pointer.
			float edge = smoothstep(0.0, 0.9, uv.x * 0.6 + (1.0 - uv.y) * 0.7);
			vAlpha = (0.10 + wave * 0.22) * edge + push * 0.55 + uCharge * 0.25;
		}
	`;
	const fragment = /* glsl */ `
		uniform vec3 uColor;
		uniform float uCharge;
		varying float vAlpha;
		void main() {
			gl_FragColor = vec4(mix(uColor, vec3(0.45, 0.6, 1.0), uCharge), min(vAlpha, 1.0));
		}
	`;

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		let disposed = false;
		let cleanup = () => {};
		// The CSS dot pattern shows until the visitor interacts; see engaged.ts.
		void whenEngaged()
			.then(() => import('three'))
			.then((THREE) => inTurn(() => !disposed && start(THREE)));

		function start(THREE: typeof import('three')) {
			const probe = document.createElement('canvas');
			if (!(probe.getContext('webgl2') ?? probe.getContext('webgl'))) return;
			const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
			renderer.domElement.setAttribute('aria-hidden', 'true');
			host.append(renderer.domElement);

			const scene = new THREE.Scene();
			const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1);
			const geometry = new THREE.BufferGeometry();
			const uniforms = {
				uTime: { value: 0 },
				uPointer: { value: new THREE.Vector2(-9999, -9999) },
				uSize: { value: new THREE.Vector2(1, 1) },
				uDot: { value: 2 * renderer.getPixelRatio() },
				uColor: { value: new THREE.Color() },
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

			// One dot per `gap` CSS pixels; rebuilt on resize (a few thousand points at most).
			function layout(width: number, height: number) {
				const cols = Math.ceil(width / gap) + 1;
				const rows = Math.ceil(height / gap) + 1;
				const positions = new Float32Array(cols * rows * 3);
				for (let r = 0, i = 0; r < rows; r++)
					for (let c = 0; c < cols; c++, i += 3) {
						positions[i] = c * gap + (r % 2) * (gap / 2);
						positions[i + 1] = r * gap;
					}
				geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
				geometry.computeBoundingSphere();
			}

			function resize() {
				const { width, height } = host.getBoundingClientRect();
				if (!width || !height) return;
				renderer.setSize(width, height, false);
				camera.right = width;
				camera.bottom = height;
				camera.updateProjectionMatrix();
				uniforms.uSize.value.set(width, height);
				layout(width, height);
				if (!running) render();
			}

			function applyColor() {
				uniforms.uColor.value.set(getComputedStyle(host).color);
				if (!running) render();
			}

			const pointer = new THREE.Vector2(-9999, -9999);
			const target = new THREE.Vector2(-9999, -9999);
			const area = host.parentElement ?? host;
			function onPointer(event: PointerEvent) {
				if (event.pointerType === 'touch') return;
				const b = host.getBoundingClientRect();
				target.set(event.clientX - b.left, event.clientY - b.top);
				if (pointer.x < -9000) pointer.copy(target);
			}
			function onLeave() {
				target.set(-9999, -9999);
				pointer.set(-9999, -9999);
			}
			area.addEventListener('pointermove', onPointer as EventListener);
			area.addEventListener('pointerleave', onLeave);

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
				uniforms.uTime.value += delta * (fx.night ? 0.35 : 1);
				uniforms.uCharge.value +=
					((fx.charged ? 1 : 0) - uniforms.uCharge.value) * (1 - Math.pow(0.02, delta));
				if (target.x > -9000) pointer.lerp(target, 1 - Math.pow(0.002, delta));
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
			ready = true;

			cleanup = () => {
				running = false;
				cancelAnimationFrame(frame);
				resizeObserver.disconnect();
				visibility.disconnect();
				themeObserver.disconnect();
				document.removeEventListener('visibilitychange', sync);
				reduced.removeEventListener('change', sync);
				area.removeEventListener('pointermove', onPointer as EventListener);
				area.removeEventListener('pointerleave', onLeave);
				geometry.dispose();
				material.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		}

		return () => {
			disposed = true;
			cleanup();
		};
	});
</script>

<div bind:this={host} class="hero-dots {className}" class:ready aria-hidden="true"></div>

<style>
	/* CSS dot grid shown from the first paint until three.js takes over (and the only layer
	   without WebGL). It costs no script. */
	.hero-dots {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
		background: radial-gradient(
				circle,
				color-mix(in srgb, currentColor 18%, transparent) 1px,
				transparent 1.5px
			)
			0 0 / 14px 14px;
	}
	.hero-dots.ready {
		background: none;
	}
	.hero-dots :global(canvas) {
		display: block;
		width: 100%;
		height: 100%;
		opacity: 0;
		transition: opacity 1200ms ease;
	}
	.hero-dots.ready :global(canvas) {
		opacity: 1;
	}
</style>
