<script lang="ts">
	import { onMount } from 'svelte';

	// Hero three.js layer: the avatar (static/assets/avatar-dots.bin, 5 bytes per point: x, y, r, g,
	// b on a 120×120 grid) drawn as dots. Points fly in from a loose sphere and settle into the face,
	// push away from a fine pointer, and drift apart as the hero scrolls out. Loads after the page is
	// idle, renders only while visible, one still frame for reduced motion, nothing without WebGL.
	let host: HTMLDivElement;
	let ready = $state(false);

	const GRID = 120;

	const vertex = /* glsl */ `
		uniform float uTime;
		uniform float uSize;
		uniform float uGather;
		uniform float uScatter;
		uniform vec2 uPointer;
		attribute vec3 aStart;
		attribute vec3 aColor;
		attribute float aSeed;
		varying vec3 vColor;
		varying float vAlpha;
		void main() {
			float g = smoothstep(0.0, 1.0, clamp(uGather * 1.4 - aSeed * 0.4, 0.0, 1.0));
			vec3 p = mix(aStart, position, g);
			p.z += sin(uTime * 0.8 + aSeed * 6.2831) * 0.012;
			// A soft bulge toward the viewer under the pointer; points never leave the face.
			vec2 away = p.xy - uPointer;
			float d = length(away);
			float push = exp(-d * d * 40.0);
			p.xy += normalize(away + 1e-4) * push * 0.025;
			p.z += push * 0.12;
			p += (aStart - position) * uScatter * (0.4 + aSeed);
			vec4 mv = modelViewMatrix * vec4(p, 1.0);
			gl_PointSize = uSize * (0.75 + aSeed * 0.5) * (1.0 + push * 0.35) / -mv.z;
			gl_Position = projectionMatrix * mv;
			vColor = aColor;
			vAlpha = g * (1.0 - uScatter * 0.85);
		}
	`;

	const fragment = /* glsl */ `
		uniform vec3 uSignal;
		uniform float uTint;
		varying vec3 vColor;
		varying float vAlpha;
		void main() {
			float d = length(gl_PointCoord - 0.5);
			if (d > 0.5) discard;
			float edge = smoothstep(0.5, 0.28, d);
			float lum = dot(vColor, vec3(0.299, 0.587, 0.114));
			vec3 color = mix(vColor, uSignal * (0.35 + lum * 1.2), uTint);
			gl_FragColor = vec4(color, edge * vAlpha);
		}
	`;

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		const probe = document.createElement('canvas');
		if (!(probe.getContext('webgl2') ?? probe.getContext('webgl'))) return;

		let disposed = false;
		let cleanup = () => {};
		const idle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 200));
		idle(() => {
			void Promise.all([
				import('#lib/three.ts'),
				fetch('/assets/avatar-dots.bin').then((r) => r.arrayBuffer())
			]).then(([THREE, buffer]) => !disposed && start(THREE, new Uint8Array(buffer)));
		});

		function start(THREE: typeof import('#lib/three.ts'), data: Uint8Array) {
			const count = Math.floor(data.length / 5);
			const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
			renderer.domElement.setAttribute('aria-hidden', 'true');
			host.append(renderer.domElement);

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
			camera.position.set(0, 0, 3.6);

			const positions = new Float32Array(count * 3);
			const starts = new Float32Array(count * 3);
			const colors = new Float32Array(count * 3);
			const seeds = new Float32Array(count);
			for (let i = 0; i < count; i++) {
				const o = i * 5;
				const x = (data[o] / GRID - 0.5) * 2;
				const y = (0.5 - data[o + 1] / GRID) * 2;
				const r = data[o + 2] / 255;
				const g = data[o + 3] / 255;
				const b = data[o + 4] / 255;
				const lum = r * 0.299 + g * 0.587 + b * 0.114;
				// Brighter features sit a little forward, so the face has relief when it turns.
				positions.set([x, y, (lum - 0.4) * 0.22], i * 3);
				colors.set([r, g, b], i * 3);
				const seed = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) || 0.5;
				seeds[i] = seed;
				const theta = seed * Math.PI * 2 * 7.0;
				const phi = Math.acos(2 * ((i * 0.618034) % 1) - 1);
				const radius = 2.2 + seed * 1.4;
				starts.set(
					[
						Math.sin(phi) * Math.cos(theta) * radius,
						Math.sin(phi) * Math.sin(theta) * radius,
						Math.cos(phi) * radius - 1
					],
					i * 3
				);
			}
			const geometry = new THREE.BufferGeometry();
			geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
			geometry.setAttribute('aStart', new THREE.BufferAttribute(starts, 3));
			geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
			geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

			const uniforms = {
				uTime: { value: 0 },
				uSize: { value: 30 * renderer.getPixelRatio() },
				uGather: { value: reduced.matches ? 1 : 0 },
				uScatter: { value: 0 },
				uPointer: { value: new THREE.Vector2(9, 9) },
				uSignal: { value: new THREE.Color() },
				uTint: { value: 0.35 }
			};
			const material = new THREE.ShaderMaterial({
				uniforms,
				vertexShader: vertex,
				fragmentShader: fragment,
				transparent: true,
				depthWrite: false
			});
			const points = new THREE.Points(geometry, material);
			scene.add(points);

			function applyTheme() {
				const light = document.documentElement.classList.contains('light');
				uniforms.uSignal.value.set(
					getComputedStyle(host).getPropertyValue('--signal').trim() || '#6ea8ff'
				);
				uniforms.uTint.value = light ? 0.15 : 0.35;
				material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
				material.needsUpdate = true;
				if (!running) render();
			}

			const pointer = new THREE.Vector2(9, 9);
			const target = new THREE.Vector2(9, 9);
			const turn = { x: 0, y: 0, tx: 0, ty: 0 };
			const ray = new THREE.Raycaster();
			const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
			const hit = new THREE.Vector3();
			const pointerHost = host.closest('#hero') ?? host;
			function onPointer(event: PointerEvent) {
				if (event.pointerType === 'touch') return;
				const bounds = host.getBoundingClientRect();
				const ndc = new THREE.Vector2(
					((event.clientX - bounds.left) / bounds.width) * 2 - 1,
					-((event.clientY - bounds.top) / bounds.height) * 2 + 1
				);
				turn.tx = -Math.max(-1, Math.min(1, ndc.y)) * 0.12;
				turn.ty = Math.max(-1, Math.min(1, ndc.x)) * 0.22;
				ray.setFromCamera(ndc, camera);
				if (ray.ray.intersectPlane(plane, hit)) target.set(hit.x, hit.y);
			}
			function onLeave() {
				target.set(9, 9);
				turn.tx = turn.ty = 0;
			}
			pointerHost.addEventListener('pointermove', onPointer as EventListener);
			pointerHost.addEventListener('pointerleave', onLeave);

			let scatterTarget = 0;
			function onScroll() {
				scatterTarget = Math.min(1, window.scrollY / Math.max(1, host.offsetHeight));
				if (!running) {
					uniforms.uScatter.value = scatterTarget;
					render();
				}
			}
			window.addEventListener('scroll', onScroll, { passive: true });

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
				uniforms.uGather.value = Math.min(1, uniforms.uGather.value + delta * 0.45);
				uniforms.uScatter.value +=
					(scatterTarget - uniforms.uScatter.value) * Math.min(1, delta * 6);
				pointer.lerp(target, 1 - Math.pow(0.004, delta));
				uniforms.uPointer.value.copy(pointer);
				turn.x += (turn.tx - turn.x) * Math.min(1, delta * 3);
				turn.y += (turn.ty - turn.y) * Math.min(1, delta * 3);
				points.rotation.set(turn.x, turn.y, 0);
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
					uniforms.uGather.value = 1;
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
			onScroll();
			render();
			ready = true;

			cleanup = () => {
				running = false;
				cancelAnimationFrame(frame);
				resizeObserver.disconnect();
				visibility.disconnect();
				themeObserver.disconnect();
				window.removeEventListener('scroll', onScroll);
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
			cleanup();
		};
	});
</script>

<div bind:this={host} class="hero-avatar" class:ready aria-hidden="true"></div>

<style>
	.hero-avatar {
		position: absolute;
		pointer-events: none;
	}
	.hero-avatar :global(canvas) {
		display: block;
		width: 100%;
		height: 100%;
		opacity: 0;
		transition: opacity 900ms var(--ease-out);
	}
	.hero-avatar.ready :global(canvas) {
		opacity: 1;
	}
</style>
