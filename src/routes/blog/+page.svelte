<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import { personRef, SITE } from '#lib/seo.ts';
	import type { BlogPost } from '#lib/types/blog.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { href } from '#lib/i18n.ts';

	let { data } = $props();
	const posts = $derived(data.posts as BlogPost[]);
	const canonical = `${SITE}${href('/blog')}`;
	const date = new Intl.DateTimeFormat(getLocale() === 'id' ? 'id-ID' : 'en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	});
</script>

<svelte:head>
	<title>{m.templates_writing_title()}</title>
	<meta name="description" content={m.templates_writing_description()} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={m.templates_writing_title()} />
	<meta property="og:description" content={m.templates_writing_social_description()} />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={m.templates_writing_title()} />
	<meta name="twitter:description" content={m.templates_writing_social_description()} />
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Blog',
		'@id': `${canonical}#blog`,
		name: m.templates_writing_title(),
		url: canonical,
		inLanguage: getLocale(),
		author: personRef,
		blogPost: posts.map((p) => ({
			'@type': 'BlogPosting',
			'@id': `${SITE}${href(`/blog/${p.slug}`)}#post`,
			author: personRef,
			headline: p.title,
			url: `${SITE}${href(`/blog/${p.slug}`)}`,
			inLanguage: getLocale(),
			datePublished: p.publishedAt
		}))
	})}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: m.templates_home(), item: `${SITE}${href('/')}` },
			{ '@type': 'ListItem', position: 2, name: m.templates_writing(), item: canonical }
		]
	})}<\/script>`}
</svelte:head>

<ShareImage alt={m.templates_share_image_alt()} />

<section class="mast">
	<p class="mono">{m.templates_writing()}</p>
	<h1>{m.templates_notes()}<span class="period">.</span></h1>
	<p class="deck">{m.templates_writing_deck()}</p>
</section>

<ol class="posts">
	{#each posts as post (post.slug)}
		<li>
			<a class="entry" href={href(`/blog/${post.slug}`)}>
				<strong>{post.title}</strong>
				<span>{post.excerpt}</span>
				<small class="mono">
					{date.format(new Date(post.publishedAt ?? post.createdAt))} · {m.templates_reading_minutes(
						{ count: post.readingTime }
					)}
				</small>
			</a>
		</li>
	{:else}
		<li class="empty">{m.templates_no_posts()}</li>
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
