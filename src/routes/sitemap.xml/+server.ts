import { SITE } from '#lib/seo.ts';
import { href } from '#lib/i18n.ts';
import { locales } from '#lib/paraglide/runtime.js';
import { getProjectLastmod, getProjects } from '#lib/server/projects.ts';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { isrHeaders } from '#lib/server/isr.ts';

export function GET() {
	const urls = locales.flatMap((locale) => {
		const entries: { path: string; lastmod?: string }[] = [
			...['/', '/about', '/faq', '/contact', '/services'].map((path) => ({
				path,
				lastmod: '2026-12-14'
			})),
			{ path: '/projects' },
			{ path: '/blog' },
			...getProjects(locale).map(({ slug }) => ({
				path: `/projects/${slug}`,
				lastmod: getProjectLastmod(slug)
			})),
			...getPublishedPosts(locale).map(({ slug, updatedAt }) => ({
				path: `/blog/${slug}`,
				lastmod: updatedAt.split('T')[0]
			}))
		];
		return entries.map(({ path, lastmod }) => {
			// English revision dates do not describe the translated copy.
			const date = locale === 'en' && lastmod ? `<lastmod>${lastmod}</lastmod>` : '';
			return `<url><loc>${SITE}${href(path, locale)}</loc>${date}</url>`;
		});
	});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
		{ headers: { 'content-type': 'application/xml', ...isrHeaders } }
	);
}
