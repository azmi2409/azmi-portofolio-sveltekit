<script lang="ts">
	import type { Project } from '#lib/types/portfolio.ts';

	let { projects = [] }: { projects?: Project[] } = $props();
	// The project whose picture shows beside the list; the first by default so the frame is never empty.
	let active = $state(0);
	const current = $derived(projects[active]);
</script>

<section id="projects" class="work" aria-labelledby="work-heading">
	<div class="work-head">
		<h2 id="work-heading" data-reveal>Shipped work</h2>
		<p data-reveal style="--i: 1">
			Products, payment libraries and AI tools, each with a case study of the problem and what
			changed.
		</p>
	</div>

	<div class="work-body">
		<ol class="ledger" onpointerleave={() => (active = 0)}>
			{#each projects as project, index (project.slug)}
				<li data-reveal style="--i: {Math.min(index, 6)}">
					{#if project.cover && index < 3}
						<img
							class="row-image"
							src={project.cover}
							alt=""
							width="1440"
							height="900"
							loading="lazy"
							decoding="async"
						/>
					{/if}
					<a
						href="/projects/{project.slug}"
						class="row"
						class:dim={index !== active}
						onpointerenter={() => (active = index)}
						onfocus={() => (active = index)}
					>
						<span class="row-name">{project.name}</span>
						<span class="row-kind">{project.type}</span>
						<span class="row-year">{project.year}</span>
					</a>
				</li>
			{/each}
		</ol>

		<figure class="preview" aria-hidden="true">
			{#each projects as project, index (project.slug)}
				{#if project.cover}
					<img
						src={project.cover}
						alt=""
						width="1440"
						height="900"
						loading="lazy"
						decoding="async"
						class:on={index === active}
					/>
				{/if}
			{/each}
			{#if current}
				<figcaption>{current.summary}</figcaption>
			{/if}
		</figure>
	</div>

	<a href="/projects" class="all-link link-sweep" data-reveal>See all projects and filters</a>
</section>

<style>
	.work {
		padding: var(--section-gap) var(--margin) 0;
	}
	.work-head {
		display: grid;
		gap: var(--space-m);
		margin-bottom: var(--space-xl);
	}
	.work-head h2 {
		font-size: var(--step-title);
		line-height: 1;
	}
	.work-head p {
		max-width: 36rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}

	.work-body {
		display: grid;
		gap: var(--space-xl);
	}
	.ledger {
		list-style: none;
	}
	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		grid-template-areas: 'name year' 'kind kind';
		column-gap: var(--space-m);
		row-gap: 0.2rem;
		padding-block: 0.85rem;
		transition: color var(--t-hover) ease;
	}
	.row-name {
		grid-area: name;
		font-size: var(--step-lead);
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.2;
	}
	.row-kind {
		grid-area: kind;
		color: var(--soft);
		font-size: var(--step-small);
	}
	.row-year {
		grid-area: year;
		color: var(--soft);
		font-size: var(--step-small);
		font-variant-numeric: tabular-nums;
	}
	.row-image {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 10;
		margin-top: var(--space-m);
		object-fit: cover;
		object-position: top;
		background: var(--surface);
	}

	.preview {
		display: none;
	}

	.all-link {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		margin-top: var(--space-l);
		font-size: var(--step-body);
		font-weight: 600;
	}

	@media (min-width: 1024px) {
		.work-head {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			align-items: end;
		}
		.work-body {
			grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
			align-items: start;
		}
		.row {
			grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) 4rem;
			grid-template-areas: 'name kind year';
			align-items: baseline;
			padding-block: 0.7rem;
		}
		.row-year {
			text-align: right;
		}
		.row-image {
			display: none;
		}
		.row.dim {
			color: var(--soft);
		}
		.row.dim .row-kind,
		.row.dim .row-year {
			opacity: 0.6;
		}

		.preview {
			position: sticky;
			top: 6rem;
			display: block;
		}
		.preview img {
			position: absolute;
			inset: 0 0 auto;
			width: 100%;
			aspect-ratio: 16 / 10;
			object-fit: cover;
			object-position: top;
			background: var(--surface);
			opacity: 0;
			transition: opacity 240ms ease;
		}
		.preview img.on {
			position: relative;
			opacity: 1;
		}
		.preview figcaption {
			max-width: 34rem;
			margin-top: var(--space-m);
			font-size: var(--step-body);
		}
	}
</style>
