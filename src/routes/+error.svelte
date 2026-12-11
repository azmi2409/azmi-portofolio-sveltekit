<script lang="ts">
	import { page } from '$app/state';

	const notFound = $derived(page.status === 404);
	const heading = $derived(notFound ? 'This page does not exist.' : 'Something went wrong.');
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Error'} — Azmi Muwahid</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="error-page">
	<p class="status">{page.status}</p>
	<h1>{heading}</h1>
	<p class="lead">
		{notFound
			? 'The link may be old, or the page moved. These are good places to start.'
			: 'Try again in a moment, or go back to a page that works.'}
	</p>
	<ul>
		<li><a href="/" class="link-sweep">Home</a></li>
		<li><a href="/projects" class="link-sweep">Projects</a></li>
		<li><a href="/about" class="link-sweep">About</a></li>
		<li><a href="/contact" class="link-sweep">Contact</a></li>
	</ul>
</section>

<style>
	.error-page {
		display: grid;
		min-height: 100svh;
		align-content: center;
		gap: var(--space-m);
		padding: 7rem var(--margin) var(--space-xl);
	}
	.status {
		color: var(--signal);
		font-size: var(--step-display);
		font-weight: 700;
		letter-spacing: -0.06em;
		line-height: 0.85;
		font-variant-numeric: tabular-nums;
	}
	h1 {
		font-size: var(--step-title);
		line-height: 1;
	}
	.lead {
		max-width: 34rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-l);
		margin-top: var(--space-m);
		list-style: none;
		font-size: var(--step-lead);
		font-weight: 600;
	}
	a {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
	}
</style>
