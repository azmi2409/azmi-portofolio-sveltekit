import type { PageServerLoad } from './$types';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';

export const load: PageServerLoad = async ({ setHeaders }) => {
	setIsrHeaders(setHeaders);
	const posts = await getPublishedPosts();

	return { posts };
};
