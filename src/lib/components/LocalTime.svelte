<script lang="ts">
	import { onMount } from 'svelte';
	import { fx } from '#lib/fx.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';

	let { class: className = '' }: { class?: string } = $props();
	// Client-side only: pages are cached, so a server-rendered time would be stale.
	let time = $state('');

	onMount(() => {
		// WIB is a fixed UTC+7 with no daylight saving, so plain arithmetic is exact. Building an
		// Intl.DateTimeFormat with a time zone cost about 180 ms of main thread on a throttled phone.
		const tick = () => {
			const now = new Date();
			const hour = (now.getUTCHours() + 7) % 24;
			time = `${String(hour).padStart(2, '0')}:${String(now.getUTCMinutes()).padStart(2, '0')}`;
			fx.night = hour >= 22 || hour < 6;
		};
		tick();
		const timer = setInterval(tick, 15_000);
		return () => clearInterval(timer);
	});
</script>

<span class={className}>
	{m.shared_time_location()} <span aria-hidden="true">&nbsp;/&nbsp;</span>
	{#if time}<time class="tabular-nums">{time}</time>{/if} WIB
	{#if fx.night}<span class="asleep">{m.shared_time_asleep()}</span>{/if}
</span>

<style>
	.asleep {
		opacity: 0.75;
	}
</style>
