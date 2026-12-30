<script lang="ts">
	import '../app.css';
	import Navigation from '#lib/components/Navigation.svelte';
	import GtmScript from '#lib/components/GtmScript.svelte';
	import Footer from '#lib/components/sections/Footer.svelte';
	import EasterEggs from '#lib/components/EasterEggs.svelte';
	import { personalEmail, sameAsUrls, workEmail } from '#lib/config/socialLinks.ts';
	import { vercelObservability } from '#lib/vercel.svelte.ts';
	import { page } from '$app/state';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import { reveal } from '#lib/reveal.ts';
	import { KILAT_ORG_ID, PERSON_ID, SITE, WEBSITE_ID, personRef } from '#lib/seo.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { href } from '#lib/i18n.ts';
	vercelObservability();
	const indonesian = getLocale() === 'id';
	const englishUrl = $derived(SITE + href(page.url.pathname, 'en'));
	let { children } = $props();
	// Each page's [data-reveal] nodes are new after navigation, so observe them again.
	let main: HTMLElement;
	let stopReveal = () => {};
	afterNavigate(() => {
		stopReveal();
		stopReveal = reveal(main);
	});
	onMount(() => () => stopReveal());
	// A navigation parked inside a view transition can otherwise render after a
	// newer one (e.g. a quick Back), so later navigations wait for its DOM update.
	let pendingUpdate: Promise<unknown> | null = null;
	onNavigate((navigation) => {
		if (navigation.shallow && navigation.type === 'goto') return;
		if (pendingUpdate) return pendingUpdate.then(() => undefined);
		if (
			!document.startViewTransition ||
			navigation.from?.url.pathname === navigation.to?.url.pathname ||
			matchMedia('(prefers-reduced-motion: reduce)').matches
		)
			return;
		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				// A superseded navigation rejects with "navigation aborted"; that is expected.
				await navigation.complete.catch(() => {});
			});
			const update = transition.updateCallbackDone.finally(() => {
				if (pendingUpdate === update) pendingUpdate = null;
			});
			pendingUpdate = update;
		});
	});
	const personSchema = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': PERSON_ID,
		name: 'Azmi Muwahid',
		url: SITE,
		image: `${SITE}/assets/profile.webp`,
		jobTitle: ['AI Engineer', m.entity_consultant(), m.entity_engineer(), m.entity_founder()],
		description: m.entity_bio(),
		email: [workEmail, personalEmail],
		sameAs: [...sameAsUrls, 'https://rubygems.org/profiles/azmimuwahid'],
		worksFor: [
			{
				'@type': 'Organization',
				name: 'FutureLab',
				url: 'https://futurelab.my',
				description: m.entity_futurelab()
			},
			{ '@id': KILAT_ORG_ID }
		],
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Bogor',
			addressRegion: 'West Java',
			addressCountry: 'ID'
		},
		alumniOf: {
			'@type': 'EducationalOrganization',
			name: 'Institut Pertanian Bogor (IPB)'
		},
		knowsAbout: [
			'AI agents',
			'AI automation consulting',
			'Cloud infrastructure',
			'AWS',
			'Business process automation',
			'Full-stack development',
			'Ruby on Rails',
			'SvelteKit',
			'TypeScript',
			'AI consulting',
			'Software delivery',
			'Model Context Protocol (MCP)',
			'Open-source software',
			'Go'
		],
		knowsLanguage: ['en', 'id']
	};
	const websiteSchema = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		name: 'Azmi Muwahid',
		url: SITE,
		description: m.entity_site(),
		author: personRef,
		publisher: personRef,
		inLanguage: ['en', 'id']
	};
	const organizationSchema = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': KILAT_ORG_ID,
		name: 'PT Kilat Inovasi Cerdas',
		alternateName: ['KilatBot', 'KilatHost'],
		url: 'https://kilatbot.com',
		email: 'support@kilat.host',
		foundingDate: '2026',
		description: m.entity_org(),
		founder: personRef,
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Kota Bogor',
			addressRegion: 'Jawa Barat',
			addressCountry: 'ID'
		},
		sameAs: [
			'https://x.com/kilatbot',
			'https://www.linkedin.com/company/kilatbot',
			'https://www.instagram.com/kilatbot/',
			'https://www.threads.com/@kilatbot'
		]
	};
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#f7f7f1" />
	<meta name="author" content="Azmi Muwahid" />
	{#if page.status === 200 && page.data.translated !== false}
		<link rel="alternate" hreflang="en" href={englishUrl} />
		<link rel="alternate" hreflang="id" href={SITE + href(page.url.pathname, 'id')} />
		<link rel="alternate" hreflang="x-default" href={englishUrl} />
	{/if}
	<meta property="og:site_name" content="Azmi Muwahid" />
	<meta property="og:locale" content={indonesian ? 'id_ID' : 'en_US'} />
	{#if page.status === 200 && page.data.translated !== false}
		<meta property="og:locale:alternate" content={indonesian ? 'en_US' : 'id_ID'} />
	{/if}
	<meta name="twitter:site" content="@azmikaze" />
	<meta name="twitter:creator" content="@azmikaze" />
	{@html `<script type="application/ld+json">${JSON.stringify(personSchema)}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(organizationSchema)}<\/script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(websiteSchema)}<\/script>`}
</svelte:head>

<GtmScript />
<a href="#main-content" class="skip-link">{m.nav_skip()}</a>
<Navigation />
<main bind:this={main} id="main-content" tabindex="-1" class="wrap">{@render children?.()}</main>
<Footer />
<EasterEggs />
