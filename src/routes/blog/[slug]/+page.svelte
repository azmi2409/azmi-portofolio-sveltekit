<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';

	let { data } = $props();
	const { post, Content } = $derived(data);
	const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
	const published = $derived(date.format(new Date(post.publishedAt ?? post.createdAt)));
</script>

<svelte:head>
	<!-- Primary Meta -->
	<title>{post.title} — Azmi Muwahid</title>
	<meta
		name="description"
		content={post.excerpt || `Read "${post.title}" on Azmi Muwahid's blog.`}
	/>
	<link rel="canonical" href="https://azmi.web.id/blog/{post.slug}" />

	<!-- Open Graph: article -->
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="Azmi Muwahid" />
	<meta property="og:title" content="{post.title} — Azmi Muwahid" />
	<meta
		property="og:description"
		content={post.excerpt || `Read "${post.title}" on Azmi Muwahid's blog.`}
	/>
	<meta property="og:url" content="https://azmi.web.id/blog/{post.slug}" />
	{#if post.featuredImage}
		<meta property="og:image" content={post.featuredImage} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	{#if post.publishedAt}
		<meta property="article:published_time" content={post.publishedAt} />
	{/if}
	{#if post.updatedAt}
		<meta property="article:modified_time" content={post.updatedAt} />
	{/if}
	{#each post.tags as tag}
		<meta property="article:tag" content={tag} />
	{/each}
	<meta property="article:author" content="Azmi Muwahid" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content={post.featuredImage ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content="{post.title} — Azmi Muwahid" />
	<meta
		name="twitter:description"
		content={post.excerpt || `Read "${post.title}" on Azmi Muwahid's blog.`}
	/>
	{#if post.featuredImage}
		<meta name="twitter:image" content={post.featuredImage} />
	{/if}

	<!-- JSON-LD: BlogPosting -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.excerpt ?? '',
		url: `https://azmi.web.id/blog/${post.slug}`,
		datePublished: post.publishedAt ?? post.createdAt,
		dateModified: post.updatedAt ?? post.publishedAt ?? post.createdAt,
		image: post.featuredImage ?? null,
		keywords: [...post.categories, ...post.tags].join(', '),
		author: { '@id': 'https://azmi.web.id/#person' },
		publisher: { '@id': 'https://azmi.web.id/#person' },
		isPartOf: { '@id': 'https://azmi.web.id/blog#blog' },
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': `https://azmi.web.id/blog/${post.slug}`
		},
		breadcrumb: {
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azmi.web.id' },
				{ '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://azmi.web.id/blog' },
				{
					'@type': 'ListItem',
					position: 3,
					name: post.title,
					item: `https://azmi.web.id/blog/${post.slug}`
				}
			]
		}
	})}</script>`}
</svelte:head>

{#if !post.featuredImage}<ShareImage />{/if}

<article>
	<section class="mast">
		<p class="mono">
			<a class="inline" href="/blog">Writing</a> / {post.categories[0] ?? 'Notes'}
		</p>
		<h1>{post.title}<span class="period">.</span></h1>
		{#if post.excerpt}<p class="deck">{post.excerpt}</p>{/if}
	</section>

	<div class="sectionhead mono">
		<span>
			By <a class="inline" href="/about">Azmi Muwahid</a> ·
			<time datetime={post.publishedAt}>{published}</time>
		</span>
		<span>{post.readingTime} min read</span>
	</div>

	{#if post.featuredImage}
		<img class="cover" src={post.featuredImage} alt="" width="1200" height="630" />
	{/if}

	<div class="body">
		<div class="prose"><Content /></div>
	</div>

	<div class="endcap tags">
		{#each post.tags as tag (tag)}<span class="mono">{tag}</span>{/each}
		<a href="/blog" class="back">All writing</a>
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
