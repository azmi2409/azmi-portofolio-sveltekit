<script lang="ts">
	import { page } from '$app/state';
	import DotWave from '#lib/components/DotWave.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { href } from '#lib/i18n.ts';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? m.profile_error_page_not_found() : m.profile_error()} — Azmi Muwahid</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="mast">
	<p class="mono">{page.status} · {notFound ? m.profile_not_found() : m.profile_error()}</p>
	<h1>
		{notFound ? m.profile_error_clipped() : m.profile_error_broken()}<span class="period">.</span>
	</h1>
	<p class="deck">
		{notFound ? m.profile_error_not_found_description() : m.profile_error_description()}
	</p>
</section>

{#if notFound}
	<div class="bolt-field">
		<DotWave rows={80} cols={180} shape="bolt" class="bolt-dots" />
		<span class="mono hint">{m.profile_error_bolt_hint()}</span>
	</div>
{/if}

<nav class="endcap links" aria-label={m.profile_error_start_here()}>
	<a href={href('/')}>{m.profile_home()}</a>
	<a href={href('/projects')}>{m.profile_work()}</a>
	<a href={href('/about')}>{m.profile_about()}</a>
	<a href={href('/contact')}>{m.profile_contact()}</a>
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
