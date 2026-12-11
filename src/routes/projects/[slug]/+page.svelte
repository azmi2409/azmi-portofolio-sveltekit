<script lang="ts">
	import { tick } from 'svelte';
	import { ArrowLeft, ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import ShareImage from '#lib/components/ShareImage.svelte';
	import { SITE, personRef } from '#lib/seo.ts';

	let { data } = $props();
	const { project, Content, previous, next } = $derived(data);

	// Live products are SoftwareApplication, open-source libraries are SoftwareSourceCode,
	// and everything else (retired or private work) stays a CreativeWork.
	const projectUrl = $derived(`${SITE}/projects/${project.slug}`);
	const projectImage = $derived(new URL(project.cover ?? '/og.jpg', SITE).href);
	const projectSchema = $derived.by(() => {
		const base = {
			'@context': 'https://schema.org',
			name: project.name,
			description: project.summary,
			url: projectUrl,
			mainEntityOfPage: projectUrl,
			image: projectImage,
			author: personRef,
			creator: personRef,
			dateCreated: project.year,
			dateModified: project.lastmod,
			keywords: project.stack.join(', ')
		};
		const sameAs = [project.liveUrl, project.githubUrl].filter(Boolean);
		if (
			(project.category === 'OS Library' || project.status === 'Open source') &&
			project.githubUrl
		)
			return {
				...base,
				'@type': 'SoftwareSourceCode',
				codeRepository: project.githubUrl,
				programmingLanguage: project.stack,
				sameAs
			};
		if (project.liveUrl && ['Live', 'Production'].includes(project.status))
			return {
				...base,
				'@type': 'SoftwareApplication',
				applicationCategory:
					project.category === 'API / Gateway' ? 'DeveloperApplication' : 'BusinessApplication',
				operatingSystem: 'Web',
				sameAs,
				...(project.githubUrl ? { codeRepository: project.githubUrl } : {})
			};
		return { ...base, '@type': 'CreativeWork', ...(sameAs.length ? { sameAs } : {}) };
	});
	const breadcrumbSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azmi.web.id' },
			{ '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://azmi.web.id/projects' },
			{ '@type': 'ListItem', position: 3, name: project.name, item: projectUrl }
		]
	});

	let study: HTMLDivElement;
	let toc = $state<{ id: string; label: string }[]>([]);

	// Build the in-page outline from the rendered case-study headings.
	$effect(() => {
		void project.slug;
		void tick().then(() => {
			toc = Array.from(study?.querySelectorAll('h2') ?? []).map((heading) => {
				const label = heading.textContent?.trim() ?? '';
				heading.id ||= label
					.toLowerCase()
					.replace(/[^a-z0-9]+/g, '-')
					.replace(/^-|-$/g, '');
				return { id: heading.id, label };
			});
		});
	});
</script>

<svelte:head>
	<title>{project.name} — Case Study — Azmi Muwahid</title>
	<meta name="description" content={project.summary} />
	<meta property="og:title" content={`${project.name} — Case Study`} />
	<meta property="og:description" content={project.summary} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={projectUrl} />
	<meta property="article:author" content={SITE} />
	<meta property="article:modified_time" content={project.lastmod} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={`${project.name} — Case Study`} />
	<meta name="twitter:description" content={project.summary} />
	<link rel="canonical" href={projectUrl} />

	<!-- JSON-LD: project (SoftwareApplication / SoftwareSourceCode / CreativeWork) + BreadcrumbList -->
	{@html `<script type="application/ld+json">${JSON.stringify(projectSchema)}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}<\/script>`}
</svelte:head>

<ShareImage
	url={projectImage}
	width={project.cover ? 0 : 1200}
	height={project.cover ? 0 : 630}
	alt={project.coverAlt ?? `${project.name}, a case study by Azmi Muwahid`}
/>

<article class="case">
	<div class="case-top">
		<header class="case-hero">
			<a href="/projects" class="back-link link-sweep">
				<ArrowLeft class="h-4 w-4" /> All projects
			</a>
			<p class="case-kicker">{project.category} · {project.type}</p>
			<h1 class="case-title lines">
				<span class="line"><span data-line>{project.name}</span></span>
			</h1>
			<div class="case-intro">
				<p class="case-summary" data-rise>{project.summary}</p>
				<dl class="case-meta" data-rise style="--i: 1">
					<div>
						<dt>Role</dt>
						<dd>{project.role}</dd>
					</div>
					<div>
						<dt>Year</dt>
						<dd>{project.year}</dd>
					</div>
					<div>
						<dt>Status</dt>
						<dd>{project.status}</dd>
					</div>
					<div>
						<dt>Tools</dt>
						<dd>{project.stack.join(', ')}</dd>
					</div>
				</dl>
			</div>
			{#if project.liveUrl || project.githubUrl}
				<p class="case-actions" data-rise style="--i: 2">
					{#if project.liveUrl}<a
							href={project.liveUrl}
							target="_blank"
							rel="noreferrer"
							class="button-primary"
						>
							Visit live site <ArrowUpRight class="h-4 w-4" />
						</a>{/if}
					{#if project.githubUrl}<a
							href={project.githubUrl}
							target="_blank"
							rel="noreferrer"
							class="button-secondary"
						>
							Code on GitHub <ArrowUpRight class="h-4 w-4" />
						</a>{/if}
				</p>
			{/if}
		</header>

		{#if project.cover}
			<figure class="cover">
				<img
					src={project.cover}
					alt={project.coverAlt ?? `${project.name} product interface`}
					width="1440"
					height="900"
					fetchpriority="high"
					decoding="async"
				/>
				{#if project.coverCaption}<figcaption>{project.coverCaption}</figcaption>{/if}
			</figure>
		{/if}
	</div>

	<section class="outcome" aria-label="Outcome">
		<p class="outcome-text">{project.outcome}</p>
	</section>

	{#if project.ownership.length}
		<section class="ownership" aria-labelledby="ownership-heading">
			<h2 id="ownership-heading">How I helped</h2>
			<ul>
				{#each project.ownership as item (item)}<li>{item}</li>{/each}
			</ul>
		</section>
	{/if}

	<div class="study">
		<nav class="study-nav" aria-label="Case study sections">
			{#if toc.length}
				<p class="study-nav-title">On this page</p>
				<ul>
					{#each toc as item (item.id)}
						<li><a href={`#${item.id}`} class="link-sweep">{item.label}</a></li>
					{/each}
				</ul>
			{/if}
		</nav>
		<div class="study-body">
			<div class="case-study" bind:this={study}><Content /></div>
			<section class="cta">
				<h2>Could a similar approach help your business?</h2>
				<p>
					Tell me where work gets stuck. We can find a practical first improvement and agree what
					success should look like.
				</p>
				<a href="/contact" class="button-primary">
					Discuss your challenge <ArrowRight class="h-4 w-4" />
				</a>
			</section>
		</div>
	</div>

	<nav class="pager" aria-label="More projects">
		<a href="/projects/{previous.slug}" class="pager-link">
			<span class="pager-label"><ArrowLeft class="h-4 w-4" /> Previous</span>
			<strong>{previous.name}</strong>
			<small>{previous.type}</small>
		</a>
		<a href="/projects/{next.slug}" class="pager-link next">
			<span class="pager-label">Next <ArrowRight class="h-4 w-4" /></span>
			<strong>{next.name}</strong>
			<small>{next.type}</small>
		</a>
	</nav>
</article>

<style>
	.case {
		padding: var(--page-top) var(--margin) var(--section-gap);
	}
	.case-hero {
		display: grid;
		gap: var(--space-m);
	}
	.back-link {
		display: inline-flex;
		width: fit-content;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.4rem;
		font-size: var(--step-small);
		font-weight: 600;
		text-decoration-color: transparent;
	}
	.case-kicker {
		color: var(--soft);
		font-size: var(--step-small);
		font-weight: 500;
	}
	.case-title {
		font-size: clamp(3.25rem, 9vw, 9rem);
		font-weight: 700;
		letter-spacing: -0.055em;
		line-height: 0.9;
		overflow-wrap: anywhere;
	}
	.case-intro {
		display: grid;
		gap: var(--space-l);
		margin-top: var(--space-m);
	}
	.case-summary {
		max-width: 40rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}
	.case-meta {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-m);
	}
	.case-meta dt {
		color: var(--soft);
		font-size: var(--step-small);
	}
	.case-meta dd {
		margin-top: 0.2rem;
		font-weight: 500;
	}
	.case-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
		margin-top: var(--space-s);
	}

	.cover {
		margin: var(--space-xl) calc(var(--margin) * -1) 0;
		background: var(--surface);
	}
	.cover img {
		display: block;
		width: 100%;
		max-height: 86svh;
		object-fit: cover;
		object-position: top;
	}
	.cover figcaption {
		padding: var(--space-s) var(--margin) 0;
		color: var(--soft);
		font-size: var(--step-small);
	}

	.outcome {
		margin-top: var(--space-2xl);
		padding: var(--space-xl) var(--margin);
		margin-inline: calc(var(--margin) * -1);
		background: var(--surface);
	}
	.outcome-text {
		max-width: 26ch;
		font-size: clamp(1.6rem, 2.6vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.15;
	}

	.ownership {
		display: grid;
		gap: var(--space-m);
		margin-top: var(--space-2xl);
	}
	.ownership h2,
	.cta h2 {
		font-size: var(--step-title);
		line-height: 1;
	}
	.ownership ul {
		display: grid;
		gap: var(--space-s);
		max-width: 44rem;
		padding-left: 1.2rem;
		list-style: disc;
	}

	.study {
		display: grid;
		gap: var(--space-xl);
		margin-top: var(--space-2xl);
	}
	.study-nav {
		display: none;
	}
	.study-nav-title {
		margin-bottom: var(--space-s);
		font-size: var(--step-small);
		font-weight: 600;
	}
	.study-nav ul {
		display: grid;
		gap: 0.25rem;
		list-style: none;
		font-size: var(--step-small);
	}
	.study-nav a {
		display: inline-flex;
		min-height: 2rem;
		align-items: center;
		color: var(--soft);
		text-decoration-color: transparent;
		transition:
			color var(--t-hover) ease,
			translate var(--t-hover) var(--ease-out);
	}
	@media (hover: hover) {
		.study-nav a:hover {
			color: var(--signal);
			translate: 0.25rem 0;
		}
	}
	.study-body {
		display: grid;
		gap: var(--space-2xl);
		min-width: 0;
	}
	.cta {
		display: grid;
		justify-items: start;
		gap: var(--space-m);
		padding: var(--space-xl) var(--space-l);
		background: var(--surface);
	}
	.cta p {
		max-width: 34rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}

	.pager {
		display: grid;
		gap: var(--space-s);
		margin-top: var(--space-2xl);
	}
	.pager-link {
		display: grid;
		gap: 0.3rem;
		padding: var(--space-l);
		background: var(--surface);
		transition:
			background-color var(--t-hover) ease,
			color var(--t-hover) ease;
	}
	.pager-link.next {
		justify-items: end;
		text-align: right;
	}
	.pager-label {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--soft);
		font-size: var(--step-small);
	}
	.pager-link strong {
		font-size: var(--step-lead);
		font-weight: 650;
		letter-spacing: -0.025em;
	}
	.pager-link small {
		color: var(--soft);
		font-size: var(--step-small);
	}
	@media (hover: hover) {
		.pager-link:hover {
			background: var(--foreground);
			color: var(--background);
		}
		.pager-link:hover .pager-label,
		.pager-link:hover small {
			color: inherit;
		}
	}

	@media (min-width: 900px) {
		.case-intro {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
			align-items: start;
		}
		/* Ownership and the study share one track so their right columns start on the same line. */
		.ownership,
		.study {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
			column-gap: var(--space-xl);
		}
		.study-nav {
			display: block;
			position: sticky;
			top: 6rem;
			align-self: start;
		}
		.pager {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	/* Rendered MDX. */
	.case-study {
		max-width: 44rem;
		font-size: 1.125rem;
		line-height: 1.6;
	}
	.case-study :global(h2) {
		margin: 3.5rem 0 1rem;
		scroll-margin-top: 6rem;
		font-size: clamp(1.75rem, 2.8vw, 2.5rem);
		line-height: 1.1;
	}
	.case-study :global(h2:first-child) {
		margin-top: 0;
	}
	.case-study :global(h3) {
		margin: 2.25rem 0 0.75rem;
		font-size: var(--step-lead);
		font-weight: 650;
	}
	.case-study :global(:is(p, ul, ol)) {
		margin: 1rem 0;
	}
	.case-study :global(:is(ul, ol)) {
		padding-left: 1.4rem;
	}
	.case-study :global(ul) {
		list-style: disc;
	}
	.case-study :global(ol) {
		list-style: decimal;
	}
	.case-study :global(li) {
		margin: 0.5rem 0;
	}
	.case-study :global(strong) {
		font-weight: 650;
	}
	.case-study :global(a) {
		text-decoration-line: underline;
		text-decoration-thickness: 0.07em;
		text-underline-offset: 0.2em;
	}
	/* Wide screens: the cover sits beside the header, whole and uncropped, in the first screen. */
	@media (min-width: 1100px) {
		.case-top {
			display: grid;
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			gap: var(--space-xl);
			align-items: start;
		}
		.case-title {
			font-size: clamp(3.25rem, 6vw, 6.5rem);
		}
		.case-intro {
			grid-template-columns: minmax(0, 1fr);
		}
		.cover {
			margin: 2.75rem 0 0;
			background: none;
		}
		.cover img {
			max-height: calc(100svh - 12rem);
			object-fit: contain;
			object-position: top left;
		}
		.cover figcaption {
			padding-inline: 0;
		}
	}

	@media (hover: hover) {
		.case-study :global(a:hover) {
			color: var(--signal);
		}
	}
	.case-study :global(code) {
		font-family: var(--font-mono);
		font-size: 0.9em;
		overflow-wrap: anywhere;
	}
	.case-study :global(pre) {
		overflow-x: auto;
		padding: 1rem;
		background: var(--surface);
	}
	.case-study :global(img) {
		max-width: 100%;
	}
</style>
