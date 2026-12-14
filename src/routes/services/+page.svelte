<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { href } from '#lib/i18n.ts';
	import { track } from '@vercel/analytics';
	import { SITE, WEBSITE_ID, personRef } from '#lib/seo.ts';
	import { workEmail } from '#lib/config/socialLinks.ts';
	import ShareImage from '#lib/components/ShareImage.svelte';
	const lang = getLocale();
	const name = m.service_name();
	const description = m.service_description();
	const canonical = SITE + href('/services');
	const title = name + ' — Azmi Muwahid';
	const service = {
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
	};
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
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
	<h1>{name}<span class="period">.</span></h1>
	<p class="deck">{description}</p>
</section>
<section class="editorial">
	<h2>{m.service_start()}</h2>
	<div>
		<p>{m.service_report()}</p>
		<p>
			{m.service_intro()} <a class="inline" href={href('/about')}>Azmi Muwahid</a>{m.service_role()}
			<a class="inline" href={href('/projects/kilatbot')}>KilatBot</a>{m.service_approval()}
		</p>
	</div>
</section>
<section class="editorial">
	<h2>{m.service_deliverables()}</h2>
	<div>
		<p>{m.service_map()}</p>
		<p>{m.service_pilot()}</p>
	</div>
</section>
<section class="editorial">
	<h2>{m.service_question()}</h2>
	<p>
		{m.service_rules()} <a class="inline" href={href('/projects/ai-clipper-video')}>AIClipper</a>
		{m.service_read()}
		<a class="inline" href={href('/blog/ruby-ai-agents')}>{m.service_comparison()}</a>.
	</p>
</section>
<section class="editorial">
	<h2>{m.service_send()}</h2>
	<p>{m.service_example()}</p>
</section>
<div class="endcap">
	<a
		href={`mailto:${workEmail}?subject=${encodeURIComponent(name)}`}
		onclick={() => track('consultation_email_click', { lang })}
	>
		{m.service_email()}
		{workEmail}
	</a>
</div>
