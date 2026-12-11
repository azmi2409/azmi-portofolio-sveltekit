<script lang="ts">
	import { onMount } from 'svelte';
	import { fx } from '#lib/fx.svelte.ts';

	let { class: className = '' }: { class?: string } = $props();
	const format = new Intl.DateTimeFormat('en-GB', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		timeZone: 'Asia/Jakarta'
	});
	// Client-side only: pages are cached, so a server-rendered time would be stale.
	let time = $state('');

	onMount(() => {
		const tick = () => {
			time = format.format(new Date());
			const hour = Number(time.slice(0, 2));
			fx.night = hour >= 22 || hour < 6;
		};
		tick();
		const timer = setInterval(tick, 15_000);
		return () => clearInterval(timer);
	});
</script>

<span class={className}>
	Bogor, ID <span aria-hidden="true">&nbsp;/&nbsp;</span>
	{#if time}<time class="tabular-nums">{time}</time>{/if} WIB
	{#if fx.night}<span class="asleep">· Azmi is asleep, replies tomorrow</span>{/if}
</span>

<style>
	.asleep {
		opacity: 0.75;
	}
</style>
