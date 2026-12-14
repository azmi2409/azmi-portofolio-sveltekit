<script lang="ts">
	import type { Snippet } from 'svelte';
	import { track } from '@vercel/analytics';
	import { SITE, WEBSITE_ID, personRef } from '#lib/seo.ts';
	import { workEmail } from '#lib/config/socialLinks.ts';
	import ShareImage from './ShareImage.svelte';

	let {
		lang,
		name,
		description,
		children
	}: {
		lang: 'en' | 'id';
		name: string;
		description: string;
		children: Snippet;
	} = $props();
	const paths = { en: '/services', id: '/id/layanan' };
	const other = $derived(lang === 'en' ? 'id' : 'en');
	const canonical = $derived(SITE + paths[lang]);
	const title = $derived(`${name} — Azmi Muwahid`);
	const service = $derived({
		'@context': 'https://schema.org',
		'@type': 'Service',
		'@id': canonical + '#service',
		name,
		description,
		url: canonical,
		provider: personRef,
		areaServed: { '@type': 'Country', name: 'Indonesia' },
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': canonical,
			inLanguage: lang,
			isPartOf: { '@id': WEBSITE_ID }
		}
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" hreflang="en" href={SITE + paths.en} />
	<link rel="alternate" hreflang="id" href={SITE + paths.id} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{@html `<script type="application/ld+json">${JSON.stringify(service)}<\/script>`}
</svelte:head>
<ShareImage />
<section class="mast">
	<a
		class="inline"
		href={paths[other]}
		lang={other}
		hreflang={other}
		onclick={() => track('language_switch', { to: other })}
	>
		{other === 'id' ? 'Bahasa Indonesia' : 'English'}
	</a>
	<h1>{name}<span class="period">.</span></h1>
	<p class="deck">{description}</p>
</section>
{@render children()}
<div class="endcap">
	<a
		href={`mailto:${workEmail}?subject=${encodeURIComponent(name)}`}
		onclick={() => track('consultation_email_click', { lang })}
	>
		{lang === 'id' ? 'Kirim email ke' : 'Email'}
		{workEmail}
	</a>
</div>
