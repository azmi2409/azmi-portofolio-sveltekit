import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';

/** The one host every canonical, sitemap entry, and internal link uses. */
const CANONICAL_HOST = 'azmi.web.id';

/** Retired URLs that now live elsewhere on the site. */
const MOVED: Record<string, string> = {
	'/projects/kilat-store': '/projects/kilatbot',
	'/projects/kilat-host': '/projects/kilatbot'
};

export const handle: Handle = async ({ event, resolve }) => {
	const { url } = event;
	const moved = MOVED[url.pathname.replace(/\/$/, '')];
	const wrongHost = url.hostname === `www.${CANONICAL_HOST}`;

	if (moved || wrongHost) {
		const target = new URL(moved ?? url.pathname, `https://${CANONICAL_HOST}`);
		target.search = url.search;
		// SvelteKit 3 rejects cross-origin redirects by default; the www and preview hosts redirect here.
		redirect(301, target.href, { external: [`https://${CANONICAL_HOST}`] });
	}

	return resolve(event);
};
