<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import { track } from '@vercel/analytics';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import SocialIcon from '#lib/components/icons/SocialIcon.svelte';
	import {
		emailLink,
		personalEmail,
		socialLinks,
		workEmail,
		workEmailLink
	} from '#lib/config/socialLinks.ts';

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout>;
	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(workEmail);
			copied = true;
			track('work_email_copied');
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			// Clipboard can be blocked; the address stays selectable.
		}
	}
</script>

<svelte:head>
	<title>Contact — Azmi Muwahid</title>
	<meta
		name="description"
		content="Contact Azmi Muwahid, Senior Software Engineer at FutureLab and founder of KilatBot. Work email azmi@kilat.host, or azmimuwahid@gmail.com."
	/>
	<link rel="canonical" href="https://azmi.web.id/contact" />
	<meta property="og:title" content="Contact — Azmi Muwahid" />
	<meta
		property="og:description"
		content="Contact Azmi Muwahid, Senior Software Engineer at FutureLab and founder of KilatBot. Work email azmi@kilat.host, or azmimuwahid@gmail.com."
	/>
	<meta property="og:url" content="https://azmi.web.id/contact" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Contact — Azmi Muwahid" />
	<meta
		name="twitter:description"
		content="Contact Azmi Muwahid, Senior Software Engineer at FutureLab and founder of KilatBot. Work email azmi@kilat.host, or azmimuwahid@gmail.com."
	/>

	<!-- JSON-LD: BreadcrumbList -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azmi.web.id' },
			{ '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://azmi.web.id/contact' }
		]
	})}<\/script>`}
</svelte:head>

<ShareImage />

<section class="mast">
	<p class="mono">Contact</p>
	<h1>Let’s talk<span class="period">.</span></h1>
	<p class="deck">What is taking your team more time or money than it should?</p>
</section>

<div class="endcap mail">
	<a class="contactmail" href={workEmailLink.href} onclick={() => track('work_email_click')}>
		{workEmail}
	</a>
	<button type="button" class="pill" onclick={copyEmail} aria-live="polite">
		{copied ? 'Copied' : 'Copy address'}
	</button>
</div>

<section class="editorial">
	<h2>Project enquiries</h2>
	<p>
		Tell me which task you want to improve, who does it today and what a better outcome would look
		like. For <a class="inline" href="/services">automation consulting</a>, a fictional example is
		enough. Please leave out credentials and customer records. For
		<OrgLink org="kilatbot" /> questions, the work address above reaches me directly.
	</p>
</section>
<section class="editorial">
	<h2>Working together</h2>
	<p>
		I work remotely from Bogor, Indonesia (WIB, UTC+7), with teams in Malaysia, Singapore and
		beyond. For a résumé or an engineering collaboration, write to
		<a class="inline" href={emailLink.href}>{personalEmail}</a> with a little context about the role
		or project, or
		<a class="inline" href="mailto:{personalEmail}?subject=R%C3%A9sum%C3%A9%20request">
			request my résumé
		</a>.
	</p>
</section>
<section class="editorial">
	<h2>Elsewhere</h2>
	<p class="social">
		{#each socialLinks as social (social.href)}<a
				href={social.href}
				target="_blank"
				rel="noopener noreferrer me"
				aria-label={social.label}
				title={social.label}
			>
				<SocialIcon name={social.icon} class="icon" />
			</a>{/each}
	</p>
</section>

<style>
	.mail {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
	.contactmail {
		color: var(--blue);
		font-size: clamp(1.4rem, 4.4vw, 4.5rem);
		letter-spacing: -0.05em;
		text-decoration: none;
		overflow-wrap: anywhere;
	}
	.contactmail:hover {
		opacity: 0.8;
	}
	.social {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.social a {
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border: 1px solid var(--rule);
		border-radius: 999px;
		transition:
			background-color 160ms ease,
			border-color 160ms ease,
			color 160ms ease;
	}
	.social a:hover {
		border-color: var(--blue);
		background: var(--blue-fill);
		color: var(--blue-ink);
	}
	.social :global(.icon) {
		width: 1.2rem;
		height: 1.2rem;
	}
</style>
