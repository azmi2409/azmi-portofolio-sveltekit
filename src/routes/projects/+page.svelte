<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import type { Project } from '#lib/types/portfolio.ts';

	let { data } = $props();
	const projects = $derived(data.projects as Project[]);

	const categories = ['All', 'Web App', 'OS Library', 'API / Gateway'] as const;
	const labels: Record<(typeof categories)[number], string> = {
		All: 'All',
		'Web App': 'Products',
		'OS Library': 'Libraries',
		'API / Gateway': 'APIs'
	};
	let category = $state<(typeof categories)[number]>('All');
	const visible = $derived(
		category === 'All' ? projects : projects.filter((p) => p.category === category)
	);
	const countFor = (item: (typeof categories)[number]) =>
		item === 'All' ? projects.length : projects.filter((p) => p.category === item).length;
</script>

<svelte:head>
	<title>Projects — Azmi Muwahid</title>
	<meta
		name="description"
		content="See how Azmi helps businesses reduce manual work, simplify online sales, and improve customer experiences with AI and practical software."
	/>
	<meta property="og:title" content="Projects — Azmi Muwahid" />
	<meta
		property="og:description"
		content="Real projects: the business challenge, how I helped, and what changed."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://azmi.web.id/projects" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Projects — Azmi Muwahid" />
	<meta
		name="twitter:description"
		content="See how Azmi helps businesses reduce manual work, simplify online sales, and improve customer experiences with AI and practical software."
	/>
	<link rel="canonical" href="https://azmi.web.id/projects" />

	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azmi.web.id' },
			{ '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://azmi.web.id/projects' }
		]
	})}<\/script>`}
</svelte:head>

<ShareImage />

<section class="mast">
	<p class="mono">Projects</p>
	<h1>Work archive<span class="period">.</span></h1>
	<p class="deck">
		Software for the people running a business, and tools for the developers behind it.
	</p>
</section>

<div class="filter" role="group" aria-label="Filter projects">
	{#each categories as item (item)}
		<button
			type="button"
			class="pill"
			aria-pressed={category === item}
			onclick={() => (category = item)}
		>
			{labels[item]} <span class="count">{countFor(item)}</span>
		</button>
	{/each}
</div>

<ol class="archive" aria-live="polite">
	{#each visible as project (project.slug)}
		<li>
			<a class="entry" href="/projects/{project.slug}">
				<strong>{project.name}</strong>
				<span class="summary">{project.type}</span>
				<small class="mono">{project.year} · {project.status}</small>
				{#if project.cover}
					<img
						class="thumb"
						src={project.cover}
						alt=""
						width="1440"
						height="900"
						loading="lazy"
						decoding="async"
					/>
				{/if}
			</a>
		</li>
	{/each}
</ol>

<style>
	.filter {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.count {
		opacity: 0.55;
		font-variant-numeric: tabular-nums;
	}
	.archive {
		margin: 1.25rem 0 4rem;
		border-bottom: 1px solid var(--rule);
	}
	.entry {
		position: relative;
		display: grid;
		grid-template-columns: 1.25fr 1fr 0.48fr;
		align-items: center;
		gap: 1.25rem;
		padding: 1.45rem 0;
		border-top: 1px solid var(--rule);
		transition: color 160ms ease;
	}
	.entry:hover,
	.entry:focus-visible {
		color: var(--blue);
	}
	.entry strong {
		font: 400 clamp(1.5rem, 3vw, 3rem) / 1.1 var(--font-serif);
		letter-spacing: -0.05em;
	}
	.entry small {
		text-align: right;
	}
	.thumb {
		position: absolute;
		z-index: 2;
		top: 50%;
		right: 22%;
		width: 15rem;
		aspect-ratio: 16 / 10;
		object-fit: cover;
		object-position: top;
		border: 1px solid var(--ink);
		opacity: 0;
		translate: 0 -40%;
		rotate: 2deg;
		pointer-events: none;
		transition:
			opacity 200ms ease,
			translate 300ms var(--ease-out);
	}
	@media (hover: hover) and (min-width: 960px) {
		.entry:hover .thumb {
			opacity: 1;
			translate: 0 -50%;
		}
	}
	@media (max-width: 720px) {
		.entry {
			grid-template-columns: 1fr auto;
			gap: 0.5rem;
		}
		.entry .summary {
			grid-row: 2;
			grid-column: 1 / -1;
		}
		.entry small {
			grid-row: 1;
			grid-column: 2;
			max-width: 14ch;
		}
		.thumb {
			display: none;
		}
	}
</style>
