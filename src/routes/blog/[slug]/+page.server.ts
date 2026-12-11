import type { PageServerLoad } from './$types';
import { getPostBySlug } from '#lib/server/blog.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setIsrHeaders(setHeaders);
	const post = await getPostBySlug(params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	return { post };
};
