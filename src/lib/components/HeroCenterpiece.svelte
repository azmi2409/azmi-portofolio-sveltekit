<script lang="ts">
	import { onMount } from 'svelte';
	import { fx } from '#lib/fx.svelte.ts';
	import { idle } from '#lib/engaged.ts';

	// Sculptural 3D hero centerpiece powered by Three.js WebGPURenderer + TSL shaders
	// (with automatic WebGL2 fallback). Renders an instant high-res Cycles still on first paint
	// to protect LCP, then lazy-loads the Draco + KTX2 GLB when idle, revealing solid geometry
	// through a restrained wireframe-to-solid "computing" TSL sweep. Falls back cleanly to the
	// static studio render on reduced-motion or low-power mobile devices.
	let { class: className = '' }: { class?: string } = $props();

	let host: HTMLDivElement;
	let canvasReady = $state(false);
	let backendLabel = $state<'webgpu' | 'webgl2' | 'static'>('static');

	function isLowPowerMobile(): boolean {
		const nav = navigator as Navigator & {
			deviceMemory?: number;
			connection?: { saveData?: boolean; effectiveType?: string };
		};
		if (nav.connection?.saveData) return true;
		if (nav.connection?.effectiveType === '2g' || nav.connection?.effectiveType === 'slow-2g') {
			return true;
		}
		const coarse = window.matchMedia('(pointer: coarse)').matches;
		const smallScreen = window.innerWidth <= 720;
		const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2;
		const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
		if (lowCores || lowMem) return true;
		if (coarse && smallScreen && (nav.hardwareConcurrency ?? 4) <= 4) return true;
		return false;
	}

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (reduced.matches || isLowPowerMobile()) return;

		let disposed = false;
		let cleanup = () => {};

		// Wait for two animation frames (after first paint / LCP) plus an idle slot
		// before importing Three.js WebGPU/TSL and fetching the compressed GLB.
		const schedule = () => {
			requestAnimationFrame(() => {
				if (disposed) return;
				requestAnimationFrame(() => {
					if (disposed) return;
					idle(() => {
						if (!disposed) void boot();
					});
				});
			});
		};

		async function boot() {
			const [THREE, TSL, { GLTFLoader }, { DRACOLoader }, { KTX2Loader }] = await Promise.all([
				import('three/webgpu'),
				import('three/tsl'),
				import('three/examples/jsm/loaders/GLTFLoader.js'),
				import('three/examples/jsm/loaders/DRACOLoader.js'),
				import('three/examples/jsm/loaders/KTX2Loader.js')
			]);
			if (disposed) return;

			// Guard against environments with neither WebGPU nor WebGL2
			const probe = document.createElement('canvas');
			const hasWebGPU = 'gpu' in navigator;
			const hasWebGL2 = Boolean(probe.getContext('webgl2'));
			if (!hasWebGPU && !hasWebGL2) return;

			const renderer = new THREE.WebGPURenderer({
				antialias: true,
				alpha: true,
				powerPreference: 'high-performance'
			});

			try {
				await renderer.init();
			} catch {
				renderer.dispose();
				return;
			}
			if (disposed) {
				renderer.dispose();
				return;
			}

			const isWebGPU = Boolean(
				(renderer.backend as { isWebGPUBackend?: boolean })?.isWebGPUBackend
			);
			backendLabel = isWebGPU ? 'webgpu' : 'webgl2';

			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.setClearColor(0x000000, 0);
			renderer.toneMapping = THREE.ACESFilmicToneMapping;
			renderer.toneMappingExposure = 1.04;
			renderer.domElement.setAttribute('aria-hidden', 'true');
			renderer.domElement.className = 'hero-3d-canvas';

			const scene = new THREE.Scene();
			// Exact match with Blender's Cycles still camera: 34 deg vertical FOV at z = 4.6
			const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
			camera.position.set(0, 0, 4.6);
			camera.lookAt(0, 0, 0);

			// Minimal real-time lighting: Cycles already baked soft warm studio lighting & AO.
			// These subtle lights only add dynamic specular/rim response as the object tilts.
			const hemi = new THREE.HemisphereLight(0xfffaf2, 0x353732, 1.15);
			scene.add(hemi);

			const keyLight = new THREE.DirectionalLight(0xfff8ec, 1.05);
			keyLight.position.set(-2.8, 3.0, 3.6);
			scene.add(keyLight);

			const rimLight = new THREE.DirectionalLight(0x6b82ff, 0.55);
			rimLight.position.set(2.4, 2.2, -2.6);
			scene.add(rimLight);

			// Configure Draco + KTX2 loaders with local version-locked decoders
			const dracoLoader = new DRACOLoader();
			dracoLoader.setDecoderPath('/decoders/draco/');

			const ktx2Loader = new KTX2Loader();
			ktx2Loader.setTranscoderPath('/decoders/basis/');
			ktx2Loader.detectSupport(renderer);

			const gltfLoader = new GLTFLoader();
			gltfLoader.setDRACOLoader(dracoLoader);
			gltfLoader.setKTX2Loader(ktx2Loader);

			let gltf;
			try {
				gltf = await gltfLoader.loadAsync('/models/hero-core.glb');
			} catch {
				dracoLoader.dispose();
				ktx2Loader.dispose();
				renderer.dispose();
				return;
			}
			if (disposed) {
				dracoLoader.dispose();
				ktx2Loader.dispose();
				renderer.dispose();
				return;
			}

			// TSL uniforms driving the computing reveal, theme harmonization, and subtle rim pulse
			const uReveal = TSL.uniform(0.0);
			const uDark = TSL.uniform(document.documentElement.classList.contains('dark') ? 1.0 : 0.0);
			const uCharge = TSL.uniform(0.0);
			const uTime = TSL.uniform(0.0);

			// Shared TSL spatial sweep coordinate across the sculpture (bottom-left -> top-right)
			const sweepCoord = TSL.positionLocal.y.mul(0.46).add(TSL.positionLocal.x.mul(0.24)).add(0.54);
			const frontier = uReveal.mul(1.48).sub(0.18);
			const distToFrontier = sweepCoord.sub(frontier);

			// Smooth solid mask: 1 behind the frontier, 0 ahead of it
			const solidMask = TSL.float(1.0).sub(TSL.smoothstep(-0.08, 0.14, distToFrontier));
			// Restrained cobalt "computing" scanline band right at the reveal frontier
			const scanBand = TSL.float(1.0)
				.sub(TSL.smoothstep(0.0, 0.13, TSL.abs(distToFrontier)))
				.mul(TSL.float(1.0).sub(TSL.smoothstep(0.86, 1.0, uReveal)));

			// Subtle micro-grid pulse visible only inside the active scanline band
			const gridX = TSL.abs(TSL.sin(TSL.positionLocal.x.mul(42.0).add(uTime.mul(3.0))));
			const gridY = TSL.abs(TSL.sin(TSL.positionLocal.y.mul(42.0).sub(uTime.mul(2.2))));
			const computeGrid = TSL.smoothstep(0.88, 0.99, TSL.max(gridX, gridY)).mul(scanBand);

			// View-dependent Fresnel rim for crisp beveled edge readability in light & dark themes
			const viewDir = TSL.normalize(TSL.cameraPosition.sub(TSL.positionWorld));
			const ndotv = TSL.clamp(TSL.dot(TSL.normalize(TSL.normalWorld), viewDir), 0.0, 1.0);
			const fresnel = TSL.pow(TSL.float(1.0).sub(ndotv), 3.0);

			// Theme-aware cobalt accent (#243bd9 in light paper, #5b6dff in warm-charcoal dark)
			const accentColor = TSL.mix(TSL.color(0x243bd9), TSL.color(0x5b6dff), uDark);

			const pivot = new THREE.Group();
			scene.add(pivot);

			const disposables: Array<{ dispose: () => void }> = [];

			gltf.scene.traverse((child) => {
				if (!(child instanceof THREE.Mesh)) return;
				const srcMat = child.material as {
					map?: InstanceType<typeof THREE.Texture> | null;
					aoMap?: InstanceType<typeof THREE.Texture> | null;
					dispose?: () => void;
				};

				const bakedMap = srcMat?.map ?? null;
				const bakedAo = srcMat?.aoMap ?? null;

				// 1. Primary Cycles-baked PBR TSL NodeMaterial
				const solidMat = new THREE.MeshStandardNodeMaterial({
					roughness: 0.5,
					metalness: 0.14,
					transparent: true,
					depthWrite: true
				});

				if (bakedMap) {
					const sampled = TSL.texture(bakedMap, TSL.uv()).rgb;
					// Harmonize luminance across #f7f7f1 warm paper and #121311 warm charcoal
					const themeGain = TSL.mix(TSL.float(1.16), TSL.float(0.86), uDark);
					const warmTint = TSL.mix(TSL.vec3(1.0, 0.995, 0.98), TSL.vec3(0.95, 0.96, 1.0), uDark);
					let baseNode = sampled.mul(themeGain).mul(warmTint);
					if (bakedAo) {
						const aoSample = TSL.texture(bakedAo, TSL.uv()).r;
						const aoStrength = TSL.mix(TSL.float(0.18), TSL.float(0.32), uDark);
						baseNode = baseNode.mul(TSL.mix(TSL.float(1.0), aoSample, aoStrength));
					}
					solidMat.colorNode = baseNode;
				} else {
					solidMat.colorNode = TSL.color(0xdcd8cd);
				}

				// Emissive: restrained scanline frontier + subtle dark-mode Fresnel rim + Easter egg charge
				const rimBoost = TSL.mix(TSL.float(0.06), TSL.float(0.28), uDark).add(uCharge.mul(0.55));
				solidMat.emissiveNode = accentColor.mul(
					scanBand.mul(0.85).add(computeGrid.mul(0.65)).add(fresnel.mul(rimBoost))
				);
				solidMat.opacityNode = solidMask;

				child.material = solidMat;
				disposables.push(solidMat);
				if (srcMat?.dispose) srcMat.dispose();

				// 2. Companion wireframe TSL overlay for the initial "computing" reveal
				const wireMat = new THREE.MeshBasicNodeMaterial({
					wireframe: true,
					transparent: true,
					depthWrite: false
				});
				const wireLineColor = TSL.mix(
					TSL.mix(TSL.color(0x191a17), TSL.color(0xecece4), uDark),
					accentColor,
					TSL.clamp(scanBand.mul(1.4).add(0.35), 0.0, 1.0)
				);
				// Wireframe shows ahead of the solid frontier + highlights the frontier, then fades out cleanly
				const wireVis = TSL.float(1.0)
					.sub(solidMask.mul(0.92))
					.mul(TSL.float(0.32).add(scanBand.mul(0.55)))
					.mul(TSL.float(1.0).sub(TSL.smoothstep(0.88, 1.0, uReveal)));
				wireMat.colorNode = wireLineColor;
				wireMat.opacityNode = wireVis;

				const wireMesh = new THREE.Mesh(child.geometry, wireMat);
				wireMesh.position.copy(child.position);
				wireMesh.rotation.copy(child.rotation);
				wireMesh.scale.copy(child.scale).multiplyScalar(1.003);
				wireMesh.renderOrder = 2;
				child.parent?.add(wireMesh);
				disposables.push(wireMat);
			});

			pivot.add(gltf.scene);

			// Physical inertia state (second-order spring-damped angular momentum)
			const targetTilt = new THREE.Vector2(0, 0);
			const currentTilt = new THREE.Vector2(0, 0);
			const tiltVelocity = new THREE.Vector2(0, 0);

			let targetDark = document.documentElement.classList.contains('dark') ? 1 : 0;
			let revealElapsed = 0;
			const revealDuration = 1.65;

			const area = host.closest('.hero') ?? host.parentElement ?? host;
			function onPointerMove(event: PointerEvent) {
				if (event.pointerType === 'touch') return;
				const rect = area.getBoundingClientRect();
				if (!rect.width || !rect.height) return;
				const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
				const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
				// Restrained, tactile cursor-reactive tilt
				targetTilt.set(Math.max(-1, Math.min(1, ny)) * 0.16, Math.max(-1, Math.min(1, nx)) * 0.24);
			}
			function onPointerLeave() {
				targetTilt.set(0, 0);
			}
			area.addEventListener('pointermove', onPointerMove as EventListener, { passive: true });
			area.addEventListener('pointerleave', onPointerLeave, { passive: true });

			function syncTheme() {
				targetDark = document.documentElement.classList.contains('dark') ? 1 : 0;
				if (!running && !contextLost) renderer.render(scene, camera);
			}

			function resize() {
				if (contextLost) return;
				const rect = host.getBoundingClientRect();
				const size = Math.max(1, Math.round(Math.min(rect.width, rect.height)));
				renderer.setSize(size, size, false);
				camera.aspect = 1;
				camera.updateProjectionMatrix();
				if (!running) renderer.render(scene, camera);
			}

			let running = false;
			let visible = false;
			let contextLost = false;
			let rafId = 0;
			let lastTime = 0;

			function tick() {
				const now = performance.now();
				const dt = Math.min((now - lastTime) / 1000, 0.05);
				lastTime = now;

				uTime.value += dt;

				// Restrained cubic ease-out wireframe-to-solid computing reveal
				if (revealElapsed < revealDuration) {
					revealElapsed = Math.min(revealDuration, revealElapsed + dt);
					const p = revealElapsed / revealDuration;
					uReveal.value = 1 - Math.pow(1 - p, 3);
				} else {
					uReveal.value = 1.0;
				}

				// Smooth theme & charge transitions
				const themeAlpha = 1 - Math.pow(0.015, dt);
				uDark.value += (targetDark - uDark.value) * themeAlpha;
				uCharge.value += ((fx.charged ? 1 : 0) - uCharge.value) * themeAlpha;

				// Critically-damped spring inertia for real physical weight
				const stiffness = 26.0;
				const damping = 9.2;
				const ax = (targetTilt.x - currentTilt.x) * stiffness - tiltVelocity.x * damping;
				const ay = (targetTilt.y - currentTilt.y) * stiffness - tiltVelocity.y * damping;
				tiltVelocity.x += ax * dt;
				tiltVelocity.y += ay * dt;
				currentTilt.x += tiltVelocity.x * dt;
				currentTilt.y += tiltVelocity.y * dt;

				// Gentle weighted breathing float
				const t = uTime.value * (fx.night ? 0.5 : 1.0);
				pivot.position.y = Math.sin(t * 0.85) * 0.032;
				pivot.rotation.x = currentTilt.x + Math.sin(t * 0.55) * 0.025;
				pivot.rotation.y = currentTilt.y + Math.cos(t * 0.42) * 0.04;
				pivot.rotation.z = Math.sin(t * 0.35) * 0.015;

				// Subtle dynamic key/rim light shift for dark mode contrast
				keyLight.intensity = 1.05 - uDark.value * 0.28;
				rimLight.intensity = 0.45 + uDark.value * 0.55 + uCharge.value * 0.8;

				renderer.render(scene, camera);
				rafId = requestAnimationFrame(tick);
			}

			function syncRunning() {
				const shouldRun =
					!contextLost && visible && !reduced.matches && document.visibilityState === 'visible';
				if (shouldRun === running) return;
				running = shouldRun;
				if (running) {
					lastTime = performance.now();
					rafId = requestAnimationFrame(tick);
				} else {
					cancelAnimationFrame(rafId);
				}
			}

			function handleContextLost(event?: Event) {
				event?.preventDefault();
				if (contextLost) return;
				contextLost = true;
				running = false;
				cancelAnimationFrame(rafId);
				canvasReady = false;
				backendLabel = 'static';
			}

			const prevOnDeviceLost = renderer.onDeviceLost;
			renderer.onDeviceLost = (info) => {
				prevOnDeviceLost?.call(renderer, info);
				handleContextLost();
			};
			renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

			host.append(renderer.domElement);
			resize();

			// Render initial wireframe frame before revealing the canvas so the transition is seamless
			renderer.render(scene, camera);
			canvasReady = true;

			const resizeObserver = new ResizeObserver(resize);
			resizeObserver.observe(host);

			const visibilityObserver = new IntersectionObserver(
				([entry]) => {
					visible = entry.isIntersecting;
					syncRunning();
				},
				{ threshold: 0.05 }
			);
			visibilityObserver.observe(host);

			const themeObserver = new MutationObserver(syncTheme);
			themeObserver.observe(document.documentElement, {
				attributes: true,
				attributeFilter: ['class']
			});

			document.addEventListener('visibilitychange', syncRunning);
			reduced.addEventListener('change', syncRunning);

			cleanup = () => {
				running = false;
				cancelAnimationFrame(rafId);
				resizeObserver.disconnect();
				visibilityObserver.disconnect();
				themeObserver.disconnect();
				document.removeEventListener('visibilitychange', syncRunning);
				reduced.removeEventListener('change', syncRunning);
				area.removeEventListener('pointermove', onPointerMove as EventListener);
				area.removeEventListener('pointerleave', onPointerLeave);
				renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
				gltf.scene.traverse((child) => {
					if (child instanceof THREE.Mesh) {
						child.geometry?.dispose();
					}
				});
				for (const item of disposables) item.dispose();
				dracoLoader.dispose();
				ktx2Loader.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		}

		schedule();

		return () => {
			disposed = true;
			cleanup();
		};
	});
</script>

<div
	bind:this={host}
	class="hero-centerpiece {className}"
	class:ready={canvasReady}
	data-backend={backendLabel}
	aria-hidden="true"
>
	<img
		class="hero-still"
		src="/models/hero-core-still.webp"
		alt=""
		width="1200"
		height="1200"
		decoding="async"
		fetchpriority="high"
	/>
</div>

<style>
	.hero-centerpiece {
		position: relative;
		aspect-ratio: 1;
		pointer-events: none;
		user-select: none;
	}

	.hero-still {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		opacity: 1;
		filter: drop-shadow(0 18px 34px color-mix(in srgb, var(--ink) 10%, transparent));
		transition:
			opacity 650ms var(--ease-out),
			filter 300ms ease;
	}

	:global(.dark) .hero-still {
		filter: brightness(0.84) contrast(1.06)
			drop-shadow(0 22px 42px color-mix(in srgb, #000000 55%, transparent));
	}

	.hero-centerpiece.ready .hero-still {
		opacity: 0;
	}

	.hero-centerpiece :global(.hero-3d-canvas) {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		opacity: 0;
		filter: drop-shadow(0 18px 34px color-mix(in srgb, var(--ink) 9%, transparent));
		transition:
			opacity 420ms var(--ease-out),
			filter 300ms ease;
	}

	:global(.dark) .hero-centerpiece :global(.hero-3d-canvas) {
		filter: drop-shadow(0 22px 42px color-mix(in srgb, #000000 52%, transparent));
	}

	.hero-centerpiece.ready :global(.hero-3d-canvas) {
		opacity: 1;
	}
</style>
