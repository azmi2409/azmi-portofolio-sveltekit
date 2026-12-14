<script lang="ts">
	import { personRef, SITE, shareCard, WEBSITE_ID } from '#lib/seo.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { href } from '#lib/i18n.ts';

	let { data } = $props();
	const { post, Content } = $derived(data);
	const date = new Intl.DateTimeFormat(getLocale() === 'id' ? 'id-ID' : 'en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
	const published = $derived(date.format(new Date(post.publishedAt ?? post.createdAt)));
	const canonical = $derived(`${SITE}${href(`/blog/${post.slug}`)}`);
	const documentTitle = $derived(post.seoTitle ?? `${post.title} — Azmi Muwahid`);
	const description = $derived(post.seoDescription ?? post.excerpt);
	const image = $derived(
		post.featuredImage ? new URL(post.featuredImage, SITE).href : shareCard.url
	);
	const imageWidth = $derived(
		post.featuredImage ? (post.featuredImageWidth ?? 1200) : shareCard.width
	);
	const imageHeight = $derived(
		post.featuredImage ? (post.featuredImageHeight ?? 630) : shareCard.height
	);
	const imageAlt = $derived(
		post.featuredImage ? (post.featuredImageAlt ?? post.title) : m.templates_share_image_alt()
	);
	const posting = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		inLanguage: getLocale(),
		headline: post.title,
		description,
		image,
		datePublished: post.publishedAt ?? post.createdAt,
		dateModified: post.updatedAt ?? post.publishedAt ?? post.createdAt,
		author: personRef,
		publisher: personRef,
		'@id': canonical + '#post',
		mainEntityOfPage: { '@type': 'WebPage', '@id': canonical, isPartOf: { '@id': WEBSITE_ID } },
		keywords: [...post.categories, ...post.tags].join(', '),
		url: canonical
	});
	const breadcrumb = $derived({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: m.templates_home(), item: `${SITE}${href('/')}` },
			{
				'@type': 'ListItem',
				position: 2,
				name: m.templates_blog(),
				item: `${SITE}${href('/blog')}`
			},
			{ '@type': 'ListItem', position: 3, name: post.title, item: canonical }
		]
	});
</script>

<svelte:head>
	<title>{documentTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	<meta property="og:type" content="article" />
	<meta property="og:title" content={documentTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content={String(imageWidth)} />
	<meta property="og:image:height" content={String(imageHeight)} />
	<meta property="og:image:alt" content={imageAlt} />
	{#if post.publishedAt}
		<meta property="article:published_time" content={post.publishedAt} />
	{/if}
	{#if post.updatedAt}
		<meta property="article:modified_time" content={post.updatedAt} />
	{/if}
	{#each post.tags as tag}
		<meta property="article:tag" content={tag} />
	{/each}
	<meta property="article:author" content={`${SITE}${href('/about')}`} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={documentTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />

	{@html `<script type="application/ld+json">${JSON.stringify(posting)}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumb)}<\/script>`}
</svelte:head>

<article>
	<section class="mast">
		<p class="mono">
			<a class="inline" href={href('/blog')}>{m.templates_writing()}</a> / {post.categories[0] ??
				m.templates_notes()}
		</p>
		<h1>{post.title}<span class="period">.</span></h1>
		{#if post.excerpt}<p class="deck">{post.excerpt}</p>{/if}
	</section>

	<div class="sectionhead mono">
		<span>
			{m.templates_by()} <a class="inline" href={href('/about')}>Azmi Muwahid</a> ·
			<time datetime={post.publishedAt}>{published}</time>
			{#if post.updatedAt !== post.publishedAt}
				· {m.templates_updated()}
				<time datetime={post.updatedAt}>{date.format(new Date(post.updatedAt))}</time>
			{/if}
		</span>
		<span>{m.templates_reading_time({ count: post.readingTime })}</span>
	</div>

	{#if post.featuredImage}
		<img
			class="cover"
			src={post.featuredImage}
			alt={post.featuredImageAlt ?? ''}
			width={imageWidth}
			height={imageHeight}
			fetchpriority="high"
		/>
	{/if}

	<div class="body">
		<div class="prose"><Content /></div>
	</div>

	<div class="endcap tags">
		{#each post.tags as tag (tag)}<span class="mono">{tag}</span>{/each}
		<a href={href('/blog')} class="back">{m.templates_all_writing()}</a>
	</div>
</article>

<style>
	.cover {
		width: 100%;
		margin-top: 1rem;
		border: 1px solid var(--rule);
	}
	.body {
		padding: 2.2rem 0;
		border-top: 1px solid var(--rule);
	}
	@media (min-width: 960px) {
		.body {
			padding-left: 35%;
		}
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1.25rem;
		color: var(--ink-soft);
	}
	.back {
		margin-left: auto;
		color: var(--ink);
	}
</style>
