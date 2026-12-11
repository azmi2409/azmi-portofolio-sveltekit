<script lang="ts">
	import { onMount } from 'svelte';
	import { flip } from 'svelte/animate';
	import { ArrowUpRight } from '@lucide/svelte';
	import type { Project } from '#lib/types/portfolio.ts';
	import { reveal } from '#lib/reveal.ts';

	let { projects = [] }: { projects?: Project[] } = $props();

	let category = $state('All');
	let reduced = $state(true);
	const categories = ['All', 'Web App', 'OS Library', 'API / Gateway'] as const;
	const labels: Record<(typeof categories)[number], string> = {
		All: 'All',
		'Web App': 'Products',
		'OS Library': 'Libraries',
		'API / Gateway': 'APIs'
	};
	const visible = $derived(
		projects.filter((project) => category === 'All' || project.category === category)
	);
	const countFor = (item: string) =>
		item === 'All' ? projects.length : projects.filter((p) => p.category === item).length;

	let root: HTMLElement;
	onMount(() => {
		const query = window.matchMedia('(prefers-reduced-motion: reduce)');
		const sync = () => (reduced = query.matches);
		sync();
		query.addEventListener('change', sync);
		const observer = reveal(root);
		return () => {
			query.removeEventListener('change', sync);
			observer.destroy();
		};
	});
</script>

<section id="projects" class="archive" bind:this={root} aria-labelledby="projects-heading">
	<header class="archive-head">
		<h1 id="projects-heading" data-reveal>Projects</h1>
		<p data-reveal style="--i: 1">
			Practical solutions to everyday business problems: products, payment libraries and AI tools,
			each with the problem, what I did, and what changed.
		</p>
	</header>

	<div class="filters" role="group" aria-label="Project categories">
		{#each categories as item (item)}
			<button type="button" aria-pressed={category === item} onclick={() => (category = item)}>
				{labels[item]} <span class="count">{countFor(item)}</span>
			</button>
		{/each}
		<p class="result" aria-live="polite">Showing {visible.length} of {projects.length}</p>
	</div>

	<ul class="cards">
		{#each visible as project, index (project.slug)}
			<li class="card" class:lead={index === 0} animate:flip={{ duration: reduced ? 0 : 420 }}>
				<a href="/projects/{project.slug}" class="card-image" tabindex="-1" aria-hidden="true">
					{#if project.cover}
						<img
							src={project.cover}
							alt=""
							width="1440"
							height="900"
							loading={index < 2 ? 'eager' : 'lazy'}
							decoding="async"
						/>
					{/if}
				</a>
				<div class="card-body">
					<p class="card-meta">{project.year} · {project.status}</p>
					<h2 class="card-title">
						<a href="/projects/{project.slug}">{project.name}</a>
					</h2>
					<p class="card-kind">{project.type}</p>
					<p class="card-summary">{project.summary}</p>
					<p class="card-stack">{project.stack.join(', ')}</p>
					<p class="card-links">
						<a href="/projects/{project.slug}" class="link-sweep">Case study</a>
						{#if project.liveUrl}
							<a href={project.liveUrl} target="_blank" rel="noreferrer" class="link-sweep">
								Live site <ArrowUpRight class="inline h-4 w-4" />
							</a>
						{/if}
						{#if project.githubUrl}
							<a href={project.githubUrl} target="_blank" rel="noreferrer" class="link-sweep">
								Code <ArrowUpRight class="inline h-4 w-4" />
							</a>
						{/if}
					</p>
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	.archive {
		padding: var(--page-top) var(--margin) var(--section-gap);
	}
	.archive-head {
		display: grid;
		gap: var(--space-m);
		margin-bottom: var(--space-xl);
	}
	.archive-head h1 {
		font-size: var(--step-display);
		font-weight: 700;
		letter-spacing: -0.055em;
		line-height: 0.86;
	}
	.archive-head p {
		max-width: 38rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-xs);
		margin-bottom: var(--space-l);
	}
	.filters button {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.5rem;
		border-radius: 999px;
		padding: 0 1.1rem;
		background: var(--surface-2);
		color: var(--foreground);
		font-size: var(--step-small);
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color var(--t-hover) ease,
			color var(--t-hover) ease,
			transform var(--t-press) var(--ease-out);
	}
	.filters button:active {
		transform: scale(0.97);
	}
	.filters button[aria-pressed='true'] {
		background: var(--foreground);
		color: var(--background);
	}
	.count {
		color: inherit;
		opacity: 0.6;
		font-variant-numeric: tabular-nums;
	}
	.result {
		margin-left: auto;
		color: var(--soft);
		font-size: var(--step-small);
	}

	.cards {
		display: grid;
		gap: var(--space-xl) var(--space-l);
		list-style: none;
	}
	.card {
		display: grid;
		align-content: start;
		gap: var(--space-m);
	}
	.card-image {
		display: block;
		overflow: hidden;
		background: var(--surface);
		aspect-ratio: 16 / 10;
	}
	.card-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
		transition: transform 900ms var(--ease-out);
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.card:hover .card-image img {
			transform: scale(1.03);
		}
	}
	.card-body {
		display: grid;
		gap: 0.4rem;
	}
	.card-meta,
	.card-kind,
	.card-stack {
		color: var(--soft);
		font-size: var(--step-small);
	}
	.card-title {
		font-size: var(--step-lead);
		font-weight: 650;
		letter-spacing: -0.025em;
		line-height: 1.15;
	}
	.card-title a {
		transition: color var(--t-hover) ease;
	}
	@media (hover: hover) {
		.card-title a:hover {
			color: var(--signal);
		}
	}
	.card-summary {
		max-width: 36rem;
	}
	.card-links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-m);
		margin-top: 0.4rem;
		font-weight: 600;
	}
	.card-links a {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.25rem;
	}

	@media (min-width: 768px) {
		.cards {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.card.lead {
			grid-column: 1 / -1;
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
			align-items: end;
			gap: var(--space-l);
		}
		.card.lead .card-title {
			font-size: var(--step-title);
			line-height: 1;
		}
	}
	@media (min-width: 1200px) {
		.cards {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
