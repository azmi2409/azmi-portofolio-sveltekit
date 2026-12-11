<script lang="ts">
	import { page } from '$app/state';
	import DotWave from '#lib/components/DotWave.svelte';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Error'} — Azmi Muwahid</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="mast">
	<p class="mono">{page.status} · {notFound ? 'Not found' : 'Error'}</p>
	<h1>{notFound ? 'This page got clipped' : 'Something broke'}<span class="period">.</span></h1>
	<p class="deck">
		{notFound
			? 'The link may be old, or the page moved. These are good places to start.'
			: 'Try again in a moment, or go back to a page that works.'}
	</p>
</section>

{#if notFound}
	<div class="bolt-field">
		<DotWave rows={80} cols={180} shape="bolt" class="bolt-dots" />
		<span class="mono hint">Move the pointer over the bolt</span>
	</div>
{/if}

<nav class="endcap links" aria-label="Start here">
	<a href="/">Home</a>
	<a href="/projects">Work</a>
	<a href="/about">About</a>
	<a href="/contact">Contact</a>
</nav>

<style>
	.bolt-field {
		position: relative;
		isolation: isolate;
		height: clamp(16rem, 38vw, 30rem);
	}
	.bolt-field :global(.bolt-dots) {
		color: var(--blue);
	}
	.hint {
		position: absolute;
		right: 0;
		bottom: 0.5rem;
		color: var(--ink-soft);
		font-size: 0.75rem;
	}
	@media (hover: none) {
		.hint {
			display: none;
		}
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 2rem;
		font: 400 clamp(1.5rem, 2.6vw, 2.4rem) / 1.2 var(--font-serif);
		letter-spacing: -0.04em;
	}
</style>
