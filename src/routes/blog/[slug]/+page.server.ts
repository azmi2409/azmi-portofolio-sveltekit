import type { PageServerLoad } from './$types';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setIsrHeaders(setHeaders);
	const post = getPublishedPosts().find((item) => item.slug === params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	return { post, translated: getPublishedPosts('id').some((item) => item.slug === params.slug) };
};
