import { inject, pageview, track } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { onMount } from 'svelte';
import { page } from '$app/state';
import { dev } from '$app/env';

export const LANGUAGE_SWITCH_KEY = 'language-switch';

// The packages' `/sveltekit` entries import `$app/stores`, which SvelteKit 3 removed.
// This does what they did, reading the route from `$app/state`. Call during component init.
export function vercelObservability() {
	let speedInsights: { setRoute(route: string | null): void } | null = null;

	onMount(() => {
		const basePath = import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH;
		const config = import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG;
		// Vite's local production preview doesn't serve the /_vercel endpoints.
		if (
			!dev &&
			!basePath &&
			!config &&
			['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
		)
			return;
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
		// The language switch reloads the page, which can drop an event sent on click,
		// so the destination page reports it.
		try {
			const to = sessionStorage.getItem(LANGUAGE_SWITCH_KEY);
			if (to) {
				sessionStorage.removeItem(LANGUAGE_SWITCH_KEY);
				track('language_switch', { to });
			}
		} catch {
			// Storage blocked: the switch still works, it just goes uncounted.
		}
	});

	$effect(() => {
		const route = page.route.id;
		if (!route) return;
		pageview({ route, path: page.url.pathname });
		speedInsights?.setRoute(route);
	});
}
