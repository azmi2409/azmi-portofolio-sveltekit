<script lang="ts">
	import {
		socialLinks,
		emailLink,
		personalEmail,
		workEmail,
		workEmailLink
	} from '#lib/config/socialLinks.ts';
	import SocialIcon from '#lib/components/icons/SocialIcon.svelte';
	import CopyEmailPill from '#lib/components/CopyEmailPill.svelte';
	import DotWave from '#lib/components/DotWave.svelte';

	import { m } from '#lib/paraglide/messages.js';
	import { navigation } from '#lib/i18n.ts';
	const year = new Date().getFullYear();
	const navLinks = navigation();
</script>

<footer class="footer wrap">
	<DotWave rows={22} pixel={4} class="footer-field" />
	<div class="footer-top">
		<div class="footer-mail">
			<div class="mail-row">
				<a href={workEmailLink.href}>{workEmail}</a>
				<CopyEmailPill email={workEmail} label={m.profile_copy_address()} compact />
			</div>
			<div class="mail-row">
				<a href={emailLink.href} class="personal">{personalEmail}</a>
				<CopyEmailPill email={personalEmail} label={m.profile_copy_address()} compact />
			</div>
		</div>
		<nav class="footer-social" aria-label={m.nav_social()}>
			{#each socialLinks as social (social.href)}
				<a
					href={social.href}
					target="_blank"
					rel="noopener noreferrer me"
					aria-label={social.label}
					title={social.label}
				>
					<SocialIcon name={social.icon} class="icon" />
				</a>
			{/each}
		</nav>
	</div>
	<div class="footer-end">
		<span class="mono">© {year} Azmi Muwahid · Bogor</span>
		<nav aria-label={m.nav_footer()}>
			{#each navLinks as link (link.href)}<a href={link.href}>{link.name}</a>{/each}
		</nav>
	</div>
</footer>

<style>
	.footer {
		margin-top: 2rem;
		border-top: 1px solid var(--rule);
		position: relative;
		isolation: isolate;
	}
	.footer :global(.footer-field) {
		color: var(--ink-soft);
		opacity: 0.45;
		mask-image: linear-gradient(to top, #000 30%, transparent);
	}
	.footer-top {
		display: grid;
		gap: 1.5rem;
		padding: 2.25rem 0;
	}
	.footer-mail {
		display: grid;
		gap: 0.5rem;
	}
	.mail-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem 0.85rem;
	}
	.footer-mail a {
		width: fit-content;
		font: 400 clamp(1.6rem, 3.4vw, 2.75rem) / 1.1 var(--font-serif);
		letter-spacing: -0.04em;
		transition: color 160ms ease;
	}
	.footer-mail a.personal {
		color: var(--ink-soft);
		font-size: clamp(1.15rem, 1.8vw, 1.5rem);
	}
	.footer-mail a:hover {
		color: var(--blue);
	}
	.footer-end nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 1.5rem;
	}
	.footer-end a {
		transition: color 160ms ease;
	}
	.footer-end a:hover {
		color: var(--blue);
	}
	.footer-social {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.footer-social a {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--rule);
		border-radius: 999px;
		transition:
			background-color 160ms ease,
			border-color 160ms ease,
			color 160ms ease;
	}
	.footer-social a:hover {
		border-color: var(--blue);
		background: var(--blue-fill);
		color: var(--blue-ink);
	}
	.footer-social :global(.icon) {
		width: 1.1rem;
		height: 1.1rem;
	}
	.footer-end {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.35rem 0;
		border-top: 1px solid var(--rule);
	}
	@media (min-width: 900px) {
		.footer-top {
			grid-template-columns: 1fr auto;
			align-items: end;
		}
		.footer-social {
			justify-content: flex-end;
		}
	}
</style>
