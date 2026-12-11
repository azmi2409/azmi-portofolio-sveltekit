<script lang="ts">
	import { onMount } from 'svelte';
	import LocalTime from '#lib/components/LocalTime.svelte';
	import BrandLink from '#lib/components/BrandLink.svelte';
	import HeroAvatar from '#lib/components/HeroAvatar.svelte';

	let hero: HTMLElement;

	// Signal-coloured spotlight that trails a fine pointer across the hero.
	onMount(() => {
		const enabled = window.matchMedia(
			'(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
		);
		let frame = 0;
		const move = (event: PointerEvent) => {
			if (!enabled.matches) return;
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const bounds = hero.getBoundingClientRect();
				hero.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
				hero.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
				hero.classList.add('spot-on');
			});
		};
		const leave = () => {
			cancelAnimationFrame(frame);
			hero.classList.remove('spot-on');
		};
		hero.addEventListener('pointermove', move);
		hero.addEventListener('pointerleave', leave);
		return () => {
			leave();
			hero.removeEventListener('pointermove', move);
			hero.removeEventListener('pointerleave', leave);
		};
	});
</script>

<section id="hero" class="hero" bind:this={hero}>
	<div class="hero-avatar-slot" data-parallax style="--depth: 8%"><HeroAvatar /></div>
	<h1 class="hero-name lines" data-parallax="hero">
		<span class="line"><span data-line style="--i: 0">Azmi</span></span>
		<span class="line second"><span data-line style="--i: 1">Muwahid</span></span>
		<span class="sr-only"> · </span>
		<span class="hero-role" data-rise style="--i: 0">AI & automation consultant in Jakarta</span>
	</h1>

	<div class="hero-foot">
		<p class="hero-lead" data-rise style="--i: 1">
			I build AI agents and automation that take busywork off a business. Senior Software Engineer
			at <BrandLink brand="futurelab" />, founder of <BrandLink brand="kilatbot" />.
		</p>
		<div class="hero-action" data-rise style="--i: 2">
			<a class="button-primary magnetic" href="#contact">Tell me what slows you down</a>
			<LocalTime class="hero-time" />
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		display: grid;
		min-height: 100svh;
		grid-template-rows: 1fr auto;
		gap: var(--space-xl);
		padding: clamp(7rem, 16vh, 10rem) var(--margin) clamp(2rem, 6vh, 3.5rem);
	}
	/* Ambient glow behind the avatar, and a faint dot grid fading out from the name. */
	.hero::before {
		content: '';
		position: absolute;
		z-index: -2;
		inset: 0;
		pointer-events: none;
		background:
			radial-gradient(
				ellipse at 74% 40%,
				color-mix(in srgb, var(--signal) 15%, transparent),
				transparent 50%
			),
			radial-gradient(
					circle,
					color-mix(in srgb, var(--signal) 26%, transparent) 1px,
					transparent 1.5px
				)
				0 0 / 22px 22px;
		mask-image: radial-gradient(ellipse 80% 70% at 40% 45%, black, transparent 75%);
	}
	/* Pointer spotlight; position comes from the script, never animated. */
	.hero::after {
		content: '';
		position: absolute;
		z-index: -1;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(
			30rem circle at var(--spot-x, 50%) var(--spot-y, 30%),
			color-mix(in srgb, var(--signal) 10%, transparent),
			transparent 70%
		);
		opacity: 0;
		transition: opacity 600ms ease;
	}
	.hero:global(.spot-on)::after {
		opacity: 1;
	}
	.hero-avatar-slot {
		position: absolute;
		z-index: -1;
		top: 50%;
		right: 0;
		width: min(92vw, 34rem);
		aspect-ratio: 1;
		transform: translateY(-48%);
		pointer-events: none;
	}
	.hero-avatar-slot :global(.hero-avatar) {
		inset: 0;
	}

	.hero-name {
		align-self: center;
		font-size: var(--step-display);
		font-weight: 700;
		letter-spacing: -0.055em;
		line-height: 0.84;
	}
	.second {
		color: var(--signal);
	}
	.hero-role {
		display: block;
		margin-top: clamp(1.25rem, 3vw, 2.25rem);
		color: var(--foreground);
		font-size: var(--step-lead);
		font-weight: 500;
		letter-spacing: -0.015em;
		line-height: 1.2;
	}

	.hero-foot {
		display: grid;
		gap: var(--space-l);
		align-items: end;
	}
	.hero-lead {
		max-width: 34rem;
		font-size: var(--step-lead);
		line-height: 1.4;
		letter-spacing: -0.01em;
	}
	.hero-action {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-m);
	}
	.hero-action :global(.hero-time) {
		color: var(--soft);
		font-size: var(--step-small);
		font-variant-numeric: tabular-nums;
	}

	@media (min-width: 1024px) {
		.hero-avatar-slot {
			right: clamp(0rem, 4vw, 4rem);
			width: min(46vw, 44rem);
		}
	}
	@media (max-width: 1023px) {
		/* Under the name on small screens, quieter so the text stays readable. */
		.hero-avatar-slot {
			top: auto;
			right: 50%;
			bottom: 18%;
			opacity: 0.55;
			transform: translateX(50%);
		}
	}

	@media (min-width: 900px) {
		.hero-foot {
			grid-template-columns: minmax(0, 1fr) auto;
		}
		.hero-action {
			flex-direction: column;
			align-items: flex-end;
			gap: var(--space-s);
		}
	}

	@media (max-width: 599px) {
		.hero-name {
			font-size: 21vw;
		}
	}
</style>
