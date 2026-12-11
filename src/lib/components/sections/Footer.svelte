<script lang="ts">
	import { socialLinks, personalEmail, workEmail } from '#lib/config/socialLinks.ts';
	import LocalTime from '#lib/components/LocalTime.svelte';

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/projects/kilatbot', label: 'KilatBot case study' },
		{ href: '/about', label: 'About' },
		{ href: '/faq', label: 'Questions' },
		{ href: '/contact', label: 'Contact' }
	];
	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="footer-cols">
		<div>
			<p class="first">Azmi Muwahid</p>
			<p>AI & automation consultant</p>
			<p><LocalTime /></p>
		</div>
		<nav aria-label="Footer">
			<p class="first">Pages</p>
			<ul>
				{#each navLinks as link (link.href)}
					<li><a class="link-sweep" href={link.href}>{link.label}</a></li>
				{/each}
			</ul>
		</nav>
		<div>
			<p class="first">Elsewhere</p>
			<ul>
				{#each socialLinks as social (social.href)}
					<li>
						<a class="link-sweep" href={social.href} target="_blank" rel="noopener noreferrer">
							{social.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<div>
			<p class="first">Write</p>
			<ul>
				<li><a class="link-sweep" href="mailto:{workEmail}">{workEmail}</a></li>
				<li><a class="link-sweep" href="mailto:{personalEmail}">{personalEmail}</a></li>
				<li>
					<a class="link-sweep" href="https://kilat.host" target="_blank" rel="noreferrer">
						kilat.host
					</a>
				</li>
			</ul>
		</div>
	</div>

	<div class="footer-end">
		<p class="wordmark" aria-hidden="true">Azmi Muwahid</p>
		<p class="legal">
			© {year} Azmi Muwahid. Rain photograph and glasshouse photograph are illustrative images made for
			this site.
		</p>
	</div>
</footer>

<style>
	.footer {
		display: grid;
		min-height: 90svh;
		grid-template-rows: auto 1fr;
		gap: var(--space-xl);
		padding: var(--space-xl) var(--margin) var(--space-m);
		background: var(--background);
		overflow: hidden;
	}
	.footer-cols {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-l) var(--space-m);
		font-size: var(--step-small);
	}
	.footer-cols ul {
		display: grid;
		gap: 0.15rem;
		list-style: none;
	}
	.footer-cols a {
		display: inline-flex;
		min-height: 2.25rem;
		align-items: center;
	}
	.footer-cols p:not(.first) {
		color: var(--soft);
	}
	.first {
		margin-bottom: 0.4rem;
		font-weight: 600;
	}
	.footer-end {
		display: grid;
		align-content: end;
		gap: var(--space-s);
	}
	.wordmark {
		font-size: 15.4vw;
		font-weight: 700;
		letter-spacing: -0.06em;
		line-height: 0.8;
		white-space: nowrap;
		user-select: none;
	}
	.legal {
		color: var(--soft);
		font-size: var(--step-small);
	}

	@media (min-width: 900px) {
		.footer-cols {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>
