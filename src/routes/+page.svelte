<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import HeroSection from '#lib/components/sections/HeroSection.svelte';
	import IntroSection from '#lib/components/sections/IntroSection.svelte';
	import WorkLedger from '#lib/components/sections/WorkLedger.svelte';
	import KilatSection from '#lib/components/sections/KilatSection.svelte';
	import AboutSection from '#lib/components/sections/AboutSection.svelte';
	import ContactSection from '#lib/components/sections/ContactSection.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Azmi Muwahid — AI & Automation Consultant in Jakarta</title>
	<meta
		name="description"
		content="AI and automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot, AI agents that take busywork off small business owners."
	/>
	<link rel="canonical" href="https://azmi.web.id" />
	<meta property="og:title" content="Azmi Muwahid — AI & Automation Consultant in Jakarta" />
	<meta
		property="og:description"
		content="AI and automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot (kilat.host), AI agents for small business owners."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://azmi.web.id" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Azmi Muwahid — AI & Automation Consultant in Jakarta" />
	<meta
		name="twitter:description"
		content="AI and automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot (kilat.host), AI agents for small business owners."
	/>
</svelte:head>

<ShareImage />

<div>
	<HeroSection />
	<IntroSection />
	<WorkLedger projects={data.projects} />
	<KilatSection />
	<AboutSection />

	<figure class="glasshouse shutter drift">
		<img
			src="/images/atmosphere/glasshouse-3d.webp"
			alt="A clay-style 3D miniature palm glasshouse with small blue points of light floating inside"
			width="1920"
			height="1280"
			loading="lazy"
			decoding="async"
		/>
		<figcaption>
			Look at the whole system before changing one part of it. A 3D illustration.
		</figcaption>
	</figure>

	<ContactSection />
</div>

<style>
	.glasshouse {
		overflow: hidden;
		margin-top: var(--section-gap);
		background: var(--surface);
	}
	.glasshouse img {
		display: block;
		width: 100%;
		height: clamp(24rem, 70vw, 54rem);
		object-fit: cover;
	}
	.glasshouse figcaption {
		padding: var(--space-s) var(--margin) 0;
		color: var(--soft);
		font-size: var(--step-small);
	}
</style>
