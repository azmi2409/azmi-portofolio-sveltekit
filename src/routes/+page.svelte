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
	<ContactSection />
</div>
