import { getProjectLastmod, getProjects } from '#lib/server/projects.ts';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { isrHeaders } from '#lib/server/isr.ts';

export async function GET() {
	const base = 'https://azmi.web.id';
	const projects = await getProjects();
	interface SitemapEntry {
		loc: string;
		lastmod: string;
		changefreq: string;
		priority: string;
	}

	const staticPages: SitemapEntry[] = [
		{ loc: '/', lastmod: '2026-12-11', changefreq: 'weekly', priority: '1.0' },
		{ loc: '/projects', lastmod: '2026-11-15', changefreq: 'weekly', priority: '0.9' },
		{ loc: '/about', lastmod: '2026-12-12', changefreq: 'monthly', priority: '0.8' },
		{ loc: '/blog', lastmod: '2026-12-12', changefreq: 'weekly', priority: '0.7' },
		{ loc: '/faq', lastmod: '2026-12-11', changefreq: 'monthly', priority: '0.7' },
		{ loc: '/contact', lastmod: '2026-11-15', changefreq: 'yearly', priority: '0.5' }
	];

	const projectPages: SitemapEntry[] = projects.map((p) => ({
		loc: `/projects/${p.slug}`,
		lastmod: getProjectLastmod(p.slug),
		changefreq: 'monthly',
		priority: '0.7'
	}));

	const blogPages: SitemapEntry[] = getPublishedPosts().map((p) => ({
		loc: `/blog/${p.slug}`,
		lastmod: p.updatedAt.split('T')[0],
		changefreq: 'monthly',
		priority: '0.6'
	}));

	const allEntries = [...staticPages, ...projectPages, ...blogPages];

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${allEntries.map((e) => `<url><loc>${base}${e.loc}</loc><lastmod>${e.lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`).join('')}</urlset>`,
		{ headers: { 'content-type': 'application/xml', ...isrHeaders } }
	);
}
