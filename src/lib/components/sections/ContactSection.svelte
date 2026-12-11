<script lang="ts">
	import { Check, Copy } from '@lucide/svelte';
	import { personalEmail, workEmail } from '#lib/config/socialLinks.ts';

	// Standalone /contact page renders the heading as its h1.
	let { standalone = false }: { standalone?: boolean } = $props();
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout>;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(workEmail);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			// Clipboard can be blocked; the address stays selectable.
		}
	}
</script>

<section id="contact" class="contact" class:standalone aria-labelledby="contact-heading">
	<div class="contact-top">
		<svelte:element this={standalone ? 'h1' : 'h2'} id="contact-heading" data-reveal>
			What is taking more time than it should?
		</svelte:element>
		<p data-reveal style="--i: 1">
			Tell me what your team does by hand, where customers get stuck, or which costs keep growing.
			I’ll tell you whether AI, automation or a simpler process would help.
		</p>
	</div>

	<a class="big-email" href="mailto:{workEmail}" data-reveal>{workEmail}</a>

	<div class="contact-foot">
		<div class="contact-actions">
			<button type="button" class="button-secondary" onclick={copyEmail} aria-live="polite">
				{#if copied}<Check class="h-4 w-4" /> Copied{:else}<Copy class="h-4 w-4" /> Copy address{/if}
			</button>
			<a class="link-sweep" href="mailto:{personalEmail}">{personalEmail}</a>
		</div>
		<p class="contact-links">
			<a
				class="link-sweep"
				href="https://www.linkedin.com/in/azmimuwahid"
				target="_blank"
				rel="noreferrer"
			>
				LinkedIn
			</a>
			<a class="link-sweep" href="https://github.com/azmi2409" target="_blank" rel="noreferrer">
				GitHub
			</a>
			<a class="link-sweep" href="mailto:{personalEmail}?subject=R%C3%A9sum%C3%A9%20request">
				Request résumé
			</a>
		</p>
	</div>
</section>

<style>
	.contact {
		display: grid;
		min-height: 100svh;
		grid-template-rows: auto 1fr auto;
		gap: var(--space-xl);
		margin-top: var(--section-gap);
		padding: clamp(5rem, 10vw, 8rem) var(--margin) var(--space-xl);
		background: var(--foreground);
		color: var(--background);
		/* Inverted field: the accent flips with it so it keeps contrast. */
		--signal: #1f5fd6;
	}
	/* As its own page it starts under the nav like every other page, on the normal ground so the
	   nav stays readable over it. */
	.contact.standalone {
		margin-top: 0;
		padding-top: var(--page-top);
		background: var(--background);
		color: var(--foreground);
		--signal: inherit;
	}
	:global(html.light) .contact {
		--signal: #6ea8ff;
	}
	.contact-top {
		display: grid;
		gap: var(--space-m);
		max-width: 40rem;
	}
	.contact-top :global(h1),
	.contact-top :global(h2) {
		font-size: var(--step-title);
		line-height: 1;
	}
	.contact-top p {
		font-size: var(--step-lead);
		line-height: 1.4;
	}
	.big-email {
		align-self: end;
		overflow-wrap: anywhere;
		font-size: clamp(2.6rem, 9.2vw, 10rem);
		font-weight: 600;
		letter-spacing: -0.055em;
		line-height: 0.95;
		transition: color var(--t-hover) ease;
	}
	@media (hover: hover) {
		.big-email:hover {
			color: var(--signal);
		}
	}
	.big-email:focus-visible {
		outline-color: var(--background);
	}
	.contact-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
	}
	.contact-actions,
	.contact-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-m);
		font-weight: 600;
	}
	.contact :global(.button-secondary) {
		background: color-mix(in srgb, var(--background) 10%, var(--foreground));
		color: var(--background);
	}
	@media (hover: hover) {
		.contact :global(.button-secondary:hover) {
			background: var(--background);
			color: var(--foreground);
		}
	}
	.contact a:not(.big-email) {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
	}
</style>
