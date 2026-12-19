<script lang="ts">
	import { track } from '@vercel/analytics';
	import { notify } from '#lib/fx.svelte.ts';
	import { workEmail } from '#lib/config/socialLinks.ts';
	import { m } from '#lib/paraglide/messages.js';

	let {
		email = workEmail,
		label,
		compact = false,
		class: className = ''
	}: {
		email?: string;
		label?: string;
		compact?: boolean;
		class?: string;
	} = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
		} catch {
			const el = document.createElement('textarea');
			el.value = email;
			el.setAttribute('readonly', '');
			el.style.position = 'fixed';
			el.style.opacity = '0';
			document.body.append(el);
			el.select();
			const ok = document.execCommand('copy');
			el.remove();
			if (!ok) return;
		}
		copied = true;
		if (email === workEmail) track('work_email_copied');
		notify(`${m.profile_copied()} · ${email}`, undefined, 3000);
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2200);
	}
</script>

<button
	type="button"
	class="copy-pill mono {className}"
	class:compact
	class:copied
	onclick={copy}
	aria-label={`${m.profile_copy_address()}: ${email}`}
>
	{#if copied}
		<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
			<path d="M20 6 9 17l-5-5" />
		</svg>
		<span>{m.profile_copied()}</span>
	{:else}
		<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
			<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
			<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
		</svg>
		<span>{label ?? email}</span>
	{/if}
</button>

<style>
	.copy-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.25rem;
		padding: 0 0.85rem;
		border: 1px solid var(--hairline-strong);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		box-shadow: var(--tile-shadow);
		text-transform: none;
		letter-spacing: 0.01em;
		font-size: 0.78rem;
		white-space: nowrap;
		transition:
			transform 260ms var(--ease-spring),
			border-color 160ms ease,
			background-color 160ms ease,
			color 160ms ease;
	}
	.copy-pill.compact {
		min-height: 1.95rem;
		padding: 0 0.7rem;
		font-size: 0.72rem;
	}
	.copy-pill:hover {
		border-color: var(--blue);
		color: var(--blue);
		transform: translateY(-1px);
	}
	.copy-pill:active {
		transform: translateY(0);
	}
	.copy-pill.copied {
		border-color: var(--blue);
		background: var(--blue-fill);
		color: var(--blue-ink);
	}
	.icon {
		width: 0.85rem;
		height: 0.85rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	@media (prefers-reduced-motion: reduce) {
		.copy-pill:hover,
		.copy-pill:active {
			transform: none;
		}
	}
</style>
