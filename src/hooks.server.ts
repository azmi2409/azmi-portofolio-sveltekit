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
	const path =
		event.route.id === '/projects/[slug]' ? url.pathname.replace(/\/$/, '') : url.pathname;
	const moved = MOVED[path];
	const wrongHost = url.hostname === `www.${CANONICAL_HOST}`;

	if (moved || wrongHost) {
		const target = new URL(`https://${CANONICAL_HOST}`);
		target.pathname = moved ?? path;
		target.search = url.search;
		redirect(301, target.href, { external: [target.origin] });
	}
	if (path !== url.pathname) redirect(308, path + url.search);

	if (event.route.id === '/id/layanan') {
		return resolve(event, {
			transformPageChunk: ({ html }) => html.replace('<html lang="en">', '<html lang="id">')
		});
	}
	return resolve(event);
};
