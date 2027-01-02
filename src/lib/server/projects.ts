import { getLocale } from '#lib/paraglide/runtime.js';
import { translations } from './translations.ts';
import type { Project } from '#lib/types/portfolio.ts';

const files = import.meta.glob<Record<string, unknown>>('/src/content/projects/*.mdx', {
	eager: true,
	import: 'metadata'
});

const projects: Project[] = Object.entries(files)
	.map(([path, metadata]) => {
		const slug = path
			.split('/')
			.pop()!
			.replace(/\.mdx$/, '');
		const strings = ['name', 'year', 'role', 'type', 'status', 'summary', 'outcome'];
		const lists = ['ownership', 'stack'];
		if (
			!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
			strings.some((key) => typeof metadata[key] !== 'string' || !metadata[key].trim()) ||
			lists.some(
				(key) =>
					!Array.isArray(metadata[key]) ||
					!metadata[key].every((item: unknown) => typeof item === 'string')
			) ||
			typeof metadata.published !== 'boolean' ||
			typeof metadata.featured !== 'boolean' ||
			!['Web App', 'OS Library', 'API / Gateway'].includes(metadata.category as string) ||
			typeof metadata.sortOrder !== 'number' ||
			!Number.isFinite(metadata.sortOrder) ||
			['liveUrl', 'githubUrl'].some(
				(key) =>
					metadata[key] !== undefined &&
					(typeof metadata[key] !== 'string' || !/^https:\/\//.test(metadata[key]))
			) ||
			(metadata.cover !== undefined &&
				(typeof metadata.cover !== 'string' ||
					!/^\/(?!\/)/.test(metadata.cover) ||
					typeof metadata.coverAlt !== 'string')) ||
			(metadata.coverCaption !== undefined && typeof metadata.coverCaption !== 'string')
		) {
			throw new Error(`Invalid project frontmatter: ${path}`);
		}
		return { ...metadata, id: slug, slug } as unknown as Project;
	})
	.sort((a, b) => a.sortOrder - b.sortOrder);

const localized = translations(
	projects,
	import.meta.glob<Record<string, unknown>>('/src/content/projects/id/*.mdx', {
		eager: true,
		import: 'metadata'
	}),
	['role', 'ownership', 'type', 'status', 'summary', 'outcome', 'coverAlt', 'coverCaption'],
	import.meta.glob<string>('/src/content/projects/*.mdx', {
		eager: true,
		query: '?raw',
		import: 'default'
	})
);
const published = projects.filter((project) => project.published);
const indonesian = published.flatMap((project) => localized.get(project.slug) ?? []);

export function getProjects(locale = getLocale()) {
	return locale === 'id' ? indonesian : published;
}

// Last content change, not the request date: the last commit that changed each case study.
// Feeds the sitemap and each page's article:modified_time, so they cannot drift apart.
const projectLastmod: Record<string, string> = {
	'ai-clipper-video': '2026-12-14',
	'ai-mentor-matcher': '2026-12-14',
	'ai-showdown': '2026-09-27',
	aotavatar: '2026-09-27',
	'codexia-live': '2026-09-27',
	'diy-visa': '2026-09-27',
	'gopay-merchant-qris-gateway': '2026-09-27',
	'forge-suite': '2026-12-12',
	'funblood-webgl': '2027-01-02',
	'indonesian-qris-gems': '2026-12-14',
	'iscylla-store': '2026-09-27',
	jamboard: '2026-12-12',
	'kilat-artifact': '2026-12-12',
	kilatbot: '2026-12-27',
	lampblacktd: '2027-01-02',
	'pocketbase-ruby': '2026-12-14',
	'portfolio-content-system': '2026-12-14',
	'rails-ai-gateway': '2026-09-27',
	'rails-crypto-payment': '2026-09-27',
	'rails-mailer-sandbox': '2026-09-27'
};

export function getProjectLastmod(slug: string) {
	const lastmod = projectLastmod[slug];
	if (!lastmod) throw new Error(`Missing lastmod for project: ${slug}`);
	return lastmod;
}
