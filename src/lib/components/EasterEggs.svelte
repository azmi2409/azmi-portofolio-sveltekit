<script lang="ts">
	import { onMount } from 'svelte';
	import { fx, charge } from '#lib/fx.svelte.ts';
	import { workEmail } from '#lib/config/socialLinks.ts';
	import { m } from '#lib/paraglide/messages.js';

	// Konami code or typing "kilat" (outside form fields) strikes lightning across the page.
	const konami = [
		'ArrowUp',
		'ArrowUp',
		'ArrowDown',
		'ArrowDown',
		'ArrowLeft',
		'ArrowRight',
		'ArrowLeft',
		'ArrowRight',
		'b',
		'a'
	];
	const word = 'kilat';

	onMount(() => {
		console.log(
			`%cam.%c\n\n${m.shared_easter_console()}\n${workEmail}\n\n${m.shared_easter_hint()}`,
			'font: 900 42px/1 system-ui, sans-serif; letter-spacing: -0.08em; color: #243bd9',
			'font: 13px/1.5 ui-monospace, monospace'
		);

		let keys: string[] = [];
		let typed = '';
		function onKey(event: KeyboardEvent) {
			const target = event.target as HTMLElement | null;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if (target?.closest('input, textarea, select, [contenteditable]')) return;
			const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
			keys = [...keys, key].slice(-konami.length);
			typed = (typed + (key.length === 1 ? key : ' ')).slice(-word.length);
			if (keys.join() === konami.join() || typed === word) {
				keys = [];
				typed = '';
				charge();
			}
		}
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

{#key fx.strike}
	{#if fx.strike}
		<svg class="strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
			<path d="M58 -2 40 38h14L34 70h12L26 102" />
		</svg>
	{/if}
{/key}

<div class="toast-region" aria-live="polite">
	{#if fx.note}
		{#key fx.note.id}
			<p class="toast mono">
				{fx.note.text}
				{#if fx.note.href}
					<a href={fx.note.href}>
						{m.shared_easter_hello()}
					</a>
				{/if}
			</p>
		{/key}
	{/if}
</div>

<style>
	.strike {
		position: fixed;
		z-index: 60;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		opacity: 0;
		animation: flash 900ms ease-out;
	}
	.strike path {
		fill: none;
		stroke: var(--blue-soft);
		stroke-width: 0.9;
		stroke-linejoin: bevel;
		vector-effect: non-scaling-stroke;
		filter: drop-shadow(0 0 6px var(--blue)) drop-shadow(0 0 22px var(--blue));
	}
	@keyframes flash {
		0%,
		12%,
		24% {
			opacity: 1;
		}
		6%,
		18% {
			opacity: 0.2;
		}
		100% {
			opacity: 0;
		}
	}

	.toast-region {
		position: fixed;
		z-index: 61;
		right: 1rem;
		bottom: 1rem;
		pointer-events: none;
	}
	.toast {
		display: flex;
		gap: 0.85rem;
		align-items: center;
		margin: 0;
		padding: 0.7rem 1.15rem;
		border: 1px solid var(--hairline-strong);
		border-radius: 999px;
		background: var(--ink);
		color: var(--paper);
		box-shadow: 0 14px 30px -12px rgb(0 0 0 / 0.35);
		font-size: 0.78rem;
		pointer-events: auto;
		animation: rise 360ms var(--ease-spring);
	}
	.toast a {
		color: var(--blue-soft);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@keyframes rise {
		from {
			opacity: 0;
			translate: 0 12px;
		}
	}
</style>
