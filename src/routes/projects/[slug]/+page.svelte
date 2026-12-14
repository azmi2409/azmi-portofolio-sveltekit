<script lang="ts">
	import { tick } from 'svelte';
	import ShareImage from '#lib/components/ShareImage.svelte';
	import DotWave from '#lib/components/DotWave.svelte';
	import { SITE, personRef, WEBSITE_ID } from '#lib/seo.ts';

	const categoryLabel: Record<string, string> = {
		'Web App': 'Products',
		'OS Library': 'Libraries',
		'API / Gateway': 'APIs'
	};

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
			'@id': projectUrl + '#project',
			mainEntityOfPage: { '@type': 'WebPage', '@id': projectUrl, isPartOf: { '@id': WEBSITE_ID } },
			image: projectImage,
			author: personRef,
			creator: personRef,
			dateCreated: project.year,
			dateModified: project.lastmod,
			keywords: project.stack.join(', ')
		};
		const sameAs = [project.liveUrl, project.githubUrl].filter(Boolean);
		if (
			(project.category === 'OS Library' || project.status.startsWith('Open source')) &&
			project.githubUrl
		)
			return {
				...base,
				'@type': 'SoftwareSourceCode',
				codeRepository: project.githubUrl,
				sameAs
			};
		if (project.liveUrl && ['Live', 'Production'].includes(project.status))
			return {
				...base,
				'@type': 'SoftwareApplication',
				applicationCategory:
					project.category === 'API / Gateway' ? 'DeveloperApplication' : 'BusinessApplication',
				operatingSystem: 'Web',
				sameAs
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

	// Each featured product gets its own mark raised out of the slab's dot field.
	const ornaments: Record<string, 'bolt' | 'play'> = {
		kilatbot: 'bolt',
		'ai-clipper-video': 'play'
	};

	let study: HTMLDivElement;
	let toc = $state<{ id: string; label: string }[]>([]);

	// In-page outline from the case-study headings; mdsvex renders their ids at build time.
	$effect(() => {
		void project.slug;
		void tick().then(() => {
			toc = Array.from(study?.querySelectorAll<HTMLElement>('h2[id]') ?? [], (heading) => ({
				id: heading.id,
				label: heading.textContent?.trim() ?? ''
			}));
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
	<meta property="article:author" content={`${SITE}/about`} />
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
	<section class="mast">
		<p class="mono">
			<a class="inline" href="/projects">Work archive</a> / {categoryLabel[project.category] ??
				project.category}
		</p>
		<h1>{project.name}<span class="period">.</span></h1>
		<p class="deck">{project.summary}</p>
	</section>

	<div class="slab">
		<DotWave
			rows={ornaments[project.slug] ? 120 : 34}
			cols={ornaments[project.slug] ? 220 : 150}
			class="slab-field"
			shape={ornaments[project.slug]}
			at={0.8}
		/>
		<span class="mono">{project.name}</span>
		<p class="specimen">{project.type}</p>
		<span class="mono">{project.year} · {project.status}</span>
	</div>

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
			{#if project.coverCaption}<figcaption class="mono">{project.coverCaption}</figcaption>{/if}
		</figure>
	{/if}

	<section class="editorial">
		<h2>Outcome</h2>
		<p>{project.outcome}</p>
	</section>

	{#if project.ownership.length}
		<section class="editorial">
			<h2>How I helped</h2>
			<div>
				<p class="mono role">{project.role}</p>
				<ul class="ownership">
					{#each project.ownership as item (item)}<li>{item}</li>{/each}
				</ul>
			</div>
		</section>
	{/if}

	<section class="editorial">
		<h2>Technologies</h2>
		<div>
			<p>{project.stack.join(' / ')}</p>
			{#if project.liveUrl || project.githubUrl}
				<p class="links">
					{#if project.liveUrl}<a
							class="textbtn"
							href={project.liveUrl}
							target="_blank"
							rel="noreferrer"
						>
							Visit {new URL(project.liveUrl).hostname.replace(/^www\./, '')}
						</a>{/if}
					{#if project.githubUrl}<a
							class="textbtn"
							href={project.githubUrl}
							target="_blank"
							rel="noreferrer"
						>
							Code on GitHub
						</a>{/if}
				</p>
			{/if}
		</div>
	</section>

	<div class="study">
		<nav class="study-nav" aria-label="Case study sections">
			{#if toc.length}
				<p class="mono">On this page</p>
				<ol>
					{#each toc as item (item.id)}
						<li><a href={`#${item.id}`}>{item.label}</a></li>
					{/each}
				</ol>
			{/if}
		</nav>
		<div class="prose" bind:this={study}><Content /></div>
	</div>

	<section class="editorial ask">
		<h2>Could a similar approach help your business?</h2>
		<div>
			<p>
				See <a class="inline" href="/services">how I scope an automation project</a>, from mapping
				the work to testing a change with your team.
			</p>
			<a class="textbtn" href="/contact">Discuss your challenge</a>
		</div>
	</section>

	<nav class="endcap pager" aria-label="More projects">
		<a href="/projects/{previous.slug}">
			<span class="mono">Previous</span><strong>{previous.name}</strong>
		</a>
		<a href="/projects/{next.slug}" class="next">
			<span class="mono">Next project</span><strong>{next.name}</strong>
		</a>
	</nav>
</article>

<style>
	.slab :global(.slab-field) {
		color: var(--blue-soft);
	}
	.cover {
		margin-top: 1.25rem;
		border: 1px solid var(--rule);
	}
	.cover img {
		width: 100%;
		max-height: 80svh;
		object-fit: cover;
		object-position: top;
	}
	.cover figcaption {
		padding: 0.7rem 0.9rem;
		border-top: 1px solid var(--rule);
		color: var(--ink-soft);
	}
	.editorial:first-of-type {
		margin-top: 2rem;
	}
	.role {
		color: var(--ink-soft);
	}
	.ownership {
		display: grid;
		gap: 0.6rem;
		margin-top: 0.9rem;
	}
	.ownership li {
		position: relative;
		padding-left: 1.1rem;
	}
	.ownership li::before {
		content: '';
		position: absolute;
		top: 0.62em;
		left: 0;
		width: 0.4rem;
		height: 0.4rem;
		background: var(--blue);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
	}
	.links .textbtn {
		margin-top: 1rem;
	}

	.study {
		display: grid;
		gap: 1.25rem;
		padding: 2.1rem 0;
		border-top: 1px solid var(--rule);
	}
	.study-nav {
		display: none;
	}
	.study-nav ol {
		display: grid;
		gap: 0.35rem;
		margin-top: 0.75rem;
	}
	.study-nav a {
		color: var(--ink-soft);
		transition: color 160ms ease;
	}
	.study-nav a:hover {
		color: var(--blue);
	}
	.prose :global(h2) {
		scroll-margin-top: 6rem;
	}
	.prose > :global(:first-child) {
		margin-top: 0;
	}

	.pager {
		display: grid;
		gap: 1rem;
	}
	.pager a {
		display: grid;
		gap: 0.3rem;
		text-decoration: none;
		transition: color 160ms ease;
	}
	.pager a:hover {
		color: var(--blue);
	}
	.pager strong {
		font: 400 clamp(1.6rem, 3vw, 2.8rem) / 1.1 var(--font-serif);
		letter-spacing: -0.045em;
	}
	.pager .next {
		text-align: right;
	}

	@media (min-width: 960px) {
		.study {
			grid-template-columns: 0.7fr 1.3fr;
		}
		.study-nav {
			display: block;
			position: sticky;
			top: 6rem;
			align-self: start;
		}
		.pager {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
