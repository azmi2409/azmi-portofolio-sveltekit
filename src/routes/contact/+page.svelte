<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import { track } from '@vercel/analytics';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import SocialIcon from '#lib/components/icons/SocialIcon.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { href } from '#lib/i18n.ts';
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
	<title>{m.profile_contact_title()}</title>
	<meta name="description" content={m.profile_contact_description()} />
	<link rel="canonical" href={`https://azmi.web.id${href('/contact')}`} />
	<meta property="og:title" content={m.profile_contact_title()} />
	<meta property="og:description" content={m.profile_contact_description()} />
	<meta property="og:url" content={`https://azmi.web.id${href('/contact')}`} />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={m.profile_contact_title()} />
	<meta name="twitter:description" content={m.profile_contact_description()} />

	<!-- JSON-LD: BreadcrumbList -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: m.profile_home(),
				item: `https://azmi.web.id${href('/')}`
			},
			{
				'@type': 'ListItem',
				position: 2,
				name: m.profile_contact(),
				item: `https://azmi.web.id${href('/contact')}`
			}
		]
	})}<\/script>`}
</svelte:head>

<ShareImage />

<section class="mast">
	<p class="mono">{m.profile_contact()}</p>
	<h1>{m.profile_lets_talk()}<span class="period">.</span></h1>
	<p class="deck">{m.profile_improvement_question()}</p>
</section>

<div class="endcap mail">
	<a class="contactmail" href={workEmailLink.href} onclick={() => track('work_email_click')}>
		{workEmail}
	</a>
	<button type="button" class="pill" onclick={copyEmail} aria-live="polite">
		{copied ? m.profile_copied() : m.profile_copy_address()}
	</button>
</div>

<section class="editorial">
	<h2>{m.profile_contact_project_enquiries()}</h2>
	<p>
		{m.profile_contact_enquiry_intro()}
		<a class="inline" href={href('/services')}>{m.profile_automation_consulting()}</a>, {m.profile_contact_enquiry_privacy()}
		{m.profile_contact_questions_about()}
		<OrgLink org="kilatbot" />, {m.profile_contact_work_address()}
	</p>
</section>
<section class="editorial">
	<h2>{m.profile_contact_working_together()}</h2>
	<p>
		{m.profile_contact_remote_work()}
		<a class="inline" href={emailLink.href}>{personalEmail}</a>
		{m.profile_contact_role_context()}
		<a
			class="inline"
			href={`mailto:${personalEmail}?subject=${encodeURIComponent(m.profile_resume_subject())}`}
		>
			{m.profile_contact_resume_request()}
		</a>.
	</p>
</section>
<section class="editorial">
	<h2>{m.profile_contact_elsewhere()}</h2>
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
