import { inject, pageview } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { onMount } from 'svelte';
import { page } from '$app/state';
import { dev } from '$app/env';

// The packages' `/sveltekit` entries import `$app/stores`, which SvelteKit 3 removed.
// This does what they did, reading the route from `$app/state`. Call during component init.
export function vercelObservability() {
	let speedInsights: { setRoute(route: string | null): void } | null = null;

	onMount(() => {
		const basePath = import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH;
		const config = import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG;
		inject(
			{
				mode: dev ? 'development' : 'production',
				basePath,
				disableAutoTrack: true,
				framework: 'sveltekit'
			},
			config
		);
		speedInsights = injectSpeedInsights(
			{ route: page.route.id, framework: 'sveltekit', basePath },
			config
		);
	});

	$effect(() => {
		const route = page.route.id;
		if (!route) return;
		pageview({ route, path: page.url.pathname });
		speedInsights?.setRoute(route);
	});
}
