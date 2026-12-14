import { SITE } from '#lib/seo.ts';
import { getProjectLastmod, getProjects } from '#lib/server/projects.ts';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { isrHeaders } from '#lib/server/isr.ts';

export function GET() {
	const projects = getProjects().map(({ slug }) => ({
		path: `/projects/${slug}`,
		lastmod: getProjectLastmod(slug)
	}));
	const posts = getPublishedPosts().map(({ slug, updatedAt }) => ({
		path: `/blog/${slug}`,
		lastmod: updatedAt.split('T')[0]
	}));
	const entries: { path: string; lastmod?: string }[] = [
		{ path: '/', lastmod: '2026-12-14' },
		{ path: '/about', lastmod: '2026-12-14' },
		{ path: '/faq', lastmod: '2026-12-14' },
		{ path: '/contact', lastmod: '2026-12-14' },
		{ path: '/services', lastmod: '2026-12-14' },
		{ path: '/id/layanan', lastmod: '2026-12-14' },
		{ path: '/projects' },
		{ path: '/blog' },
		...projects,
		...posts
	];
	const urls = entries.map(
		({ path, lastmod }) =>
			`<url><loc>${SITE}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
	);
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
		{ headers: { 'content-type': 'application/xml', ...isrHeaders } }
	);
}
