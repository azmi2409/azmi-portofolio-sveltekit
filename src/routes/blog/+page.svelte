<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import { personRef, SITE } from '#lib/seo.ts';
	import type { BlogPost } from '#lib/types/blog.ts';

	let { data } = $props();
	const posts = $derived(data.posts as BlogPost[]);
	const date = new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	});
</script>

<svelte:head>
	<title>Writing — Azmi Muwahid</title>
	<meta
		name="description"
		content="Notes from Azmi Muwahid on full-stack engineering, AI agents, performance and building software for small businesses."
	/>
	<link rel="canonical" href="https://azmi.web.id/blog" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Writing — Azmi Muwahid" />
	<meta
		property="og:description"
		content="Notes on full-stack engineering, AI agents, performance and building software for small businesses."
	/>
	<meta property="og:url" content="https://azmi.web.id/blog" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Writing — Azmi Muwahid" />
	<meta
		name="twitter:description"
		content="Notes on full-stack engineering, AI agents, performance and building software for small businesses."
	/>
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Blog',
		'@id': 'https://azmi.web.id/blog#blog',
		name: 'Writing — Azmi Muwahid',
		url: 'https://azmi.web.id/blog',
		author: personRef,
		blogPost: posts.map((p) => ({
			'@type': 'BlogPosting',
			'@id': `${SITE}/blog/${p.slug}#post`,
			author: personRef,
			headline: p.title,
			url: `https://azmi.web.id/blog/${p.slug}`,
			datePublished: p.publishedAt
		}))
	})}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azmi.web.id' },
			{ '@type': 'ListItem', position: 2, name: 'Writing', item: 'https://azmi.web.id/blog' }
		]
	})}<\/script>`}
</svelte:head>

<ShareImage />

<section class="mast">
	<p class="mono">Writing</p>
	<h1>Notes<span class="period">.</span></h1>
	<p class="deck">On engineering, AI agents and building software that small teams actually use.</p>
</section>

<ol class="posts">
	{#each posts as post (post.slug)}
		<li>
			<a class="entry" href="/blog/{post.slug}">
				<strong>{post.title}</strong>
				<span>{post.excerpt}</span>
				<small class="mono">
					{date.format(new Date(post.publishedAt ?? post.createdAt))} · {post.readingTime} min
				</small>
			</a>
		</li>
	{:else}
		<li class="empty">No posts yet.</li>
	{/each}
</ol>

<style>
	.posts {
		margin: 0 0 4rem;
		border-bottom: 1px solid var(--rule);
	}
	.entry {
		display: grid;
		grid-template-columns: 1.25fr 1fr 0.48fr;
		align-items: center;
		gap: 1.25rem;
		padding: 1.45rem 0;
		border-top: 1px solid var(--rule);
		transition: color 160ms ease;
	}
	.entry:hover {
		color: var(--blue);
	}
	.entry strong {
		font: 400 clamp(1.5rem, 3vw, 2.6rem) / 1.1 var(--font-serif);
		letter-spacing: -0.045em;
	}
	.entry small {
		text-align: right;
	}
	.empty {
		padding: 1.5rem 0;
		border-top: 1px solid var(--rule);
	}
	@media (max-width: 720px) {
		.entry {
			grid-template-columns: 1fr;
			gap: 0.5rem;
		}
		.entry small {
			text-align: left;
		}
	}
</style>
