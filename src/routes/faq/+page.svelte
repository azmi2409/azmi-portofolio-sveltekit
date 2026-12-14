<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import FaqSection from '#lib/components/sections/FaqSection.svelte';
	import { faqPageSchema } from '#lib/data/faq.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { href } from '#lib/i18n.ts';

	const title = m.shared_faq_title();
	const description = m.shared_faq_description();
	const url = `https://azmi.web.id${href('/faq')}`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	{@html `<script type="application/ld+json">${JSON.stringify(faqPageSchema())}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: m.shared_home(),
				item: `https://azmi.web.id${href('/')}`
			},
			{ '@type': 'ListItem', position: 2, name: m.shared_questions(), item: url }
		]
	})}<\/script>`}
</svelte:head>

<ShareImage />

<FaqSection />
