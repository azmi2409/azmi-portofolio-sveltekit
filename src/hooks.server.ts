import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { paraglideMiddleware } from '#lib/paraglide/server.js';
import { deLocalizeUrl, localizeUrl, extractLocaleFromUrl } from '#lib/paraglide/runtime.js';

/** The one host every canonical, sitemap entry, and internal link uses. */
const CANONICAL_HOST = 'azmi.web.id';

/** Retired URLs that now live elsewhere on the site. */
const MOVED: Record<string, string> = {
	'/projects/kilat-store': '/projects/kilatbot',
	'/projects/kilat-host': '/projects/kilatbot'
};

export const handle: Handle = async ({ event, resolve }) => {
	const { url } = event;
	const path =
		event.route.id === '/projects/[slug]' ? url.pathname.replace(/\/$/, '') : url.pathname;
	// English section names typed under /id (e.g. /id/about) resolve to the Indonesian page.
	const englishUnderId = /^\/id(\/(?:about|services|contact|projects(?:\/[^/]+)?))\/?$/.exec(
		url.pathname
	)?.[1];
	const moved =
		MOVED[deLocalizeUrl(url).pathname] ??
		(englishUnderId && (MOVED[englishUnderId] ?? englishUnderId));
	const wrongHost = url.hostname === `www.${CANONICAL_HOST}`;

	if (moved || wrongHost) {
		const target = new URL(`https://${CANONICAL_HOST}`);
		target.pathname = moved
			? localizeUrl(target.origin + moved, {
					locale: englishUnderId ? 'id' : (extractLocaleFromUrl(url) ?? 'en')
				}).pathname
			: path;
		target.search = url.search;
		redirect(301, target.href, { external: [target.origin] });
	}
	if (path !== url.pathname) redirect(308, path + url.search);

	return paraglideMiddleware(
		event.request,
		({ locale }) =>
			resolve(event, {
				// Preload the homepage entries and route nodes, leaving room for the hero and fonts.
				preload: ({ type, path }) =>
					type === 'css' ||
					(type === 'js' && (event.route.id !== '/' || !path.includes('/chunks/'))),
				transformPageChunk: ({ html }) => html.replace('%lang%', locale)
			}),
		{ effectiveRequestUrl: url }
	);
};
