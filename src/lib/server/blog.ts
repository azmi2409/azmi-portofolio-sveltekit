import { getLocale } from '#lib/paraglide/runtime.js';
import { translations } from './translations.ts';
import type { BlogPost } from '#lib/types/blog.ts';

const metadata = import.meta.glob<Record<string, unknown>>('/src/content/blog/*.mdx', {
	eager: true,
	import: 'metadata'
});
const sources = import.meta.glob<string>(
	['/src/content/blog/*.mdx', '/src/content/blog/id/*.mdx'],
	{
		eager: true,
		query: '?raw',
		import: 'default'
	}
);

function readingTime(path: string) {
	const body = sources[path].replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');
	if (!body.trim()) throw new Error('Missing article body: ' + path);
	return Math.max(1, Math.ceil((body.match(/\S+/g)?.length ?? 0) / 200));
}

const posts: BlogPost[] = Object.entries(metadata)
	.map(([path, meta]) => {
		const slug = path
			.split('/')
			.pop()!
			.replace(/\.mdx$/, '');
		if (
			!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
			typeof meta.title !== 'string' ||
			!meta.title.trim() ||
			typeof meta.excerpt !== 'string' ||
			(meta.seoTitle !== undefined &&
				(typeof meta.seoTitle !== 'string' || !meta.seoTitle.trim())) ||
			(meta.seoDescription !== undefined &&
				(typeof meta.seoDescription !== 'string' || !meta.seoDescription.trim())) ||
			!['draft', 'published'].includes(String(meta.status)) ||
			typeof meta.publishedAt !== 'string' ||
			!Number.isFinite(Date.parse(meta.publishedAt)) ||
			!Array.isArray(meta.categories) ||
			!meta.categories.every((item) => typeof item === 'string') ||
			!Array.isArray(meta.tags) ||
			!meta.tags.every((item) => typeof item === 'string') ||
			(meta.updatedAt !== undefined &&
				(typeof meta.updatedAt !== 'string' || !Number.isFinite(Date.parse(meta.updatedAt)))) ||
			(meta.featuredImage !== undefined &&
				(typeof meta.featuredImage !== 'string' ||
					!/^(https:\/\/|\/(?!\/))/.test(meta.featuredImage))) ||
			(meta.featuredImageAlt !== undefined && typeof meta.featuredImageAlt !== 'string') ||
			(meta.featuredImageWidth !== undefined &&
				(!Number.isInteger(meta.featuredImageWidth) || (meta.featuredImageWidth as number) <= 0)) ||
			(meta.featuredImageHeight !== undefined &&
				(!Number.isInteger(meta.featuredImageHeight) || (meta.featuredImageHeight as number) <= 0))
		) {
			throw new Error(`Invalid blog frontmatter: ${path}`);
		}
		return {
			id: slug,
			slug,
			title: meta.title,
			excerpt: meta.excerpt,
			seoTitle: meta.seoTitle as string | undefined,
			seoDescription: meta.seoDescription as string | undefined,
			status: meta.status as BlogPost['status'],
			publishedAt: meta.publishedAt,
			createdAt: meta.publishedAt,
			updatedAt: (meta.updatedAt as string | undefined) ?? meta.publishedAt,
			categories: meta.categories as string[],
			tags: meta.tags as string[],
			featuredImage: meta.featuredImage as string | undefined,
			featuredImageAlt: meta.featuredImageAlt as string | undefined,
			featuredImageWidth: meta.featuredImageWidth as number | undefined,
			featuredImageHeight: meta.featuredImageHeight as number | undefined,
			readingTime: readingTime(path)
		};
	})
	.sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!));

const localized = translations(
	posts,
	import.meta.glob<Record<string, unknown>>('/src/content/blog/id/*.mdx', {
		eager: true,
		import: 'metadata'
	}),
	['title', 'excerpt', 'categories', 'tags', 'featuredImageAlt', 'seoTitle', 'seoDescription'],
	sources
);
const published = posts.filter((post) => post.status === 'published');
const indonesian = published.flatMap((post) => localized.get(post.slug) ?? []);
for (const post of indonesian)
	post.readingTime = readingTime('/src/content/blog/id/' + post.slug + '.mdx');

export function getPublishedPosts(locale = getLocale()) {
	return locale === 'id' ? indonesian : published;
}
