import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getProjectLastmod, getProjects } from '#lib/server/projects.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';

// Let the hook resolve retired slugs and trailing slashes in one permanent redirect.
export const trailingSlash = 'ignore';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setIsrHeaders(setHeaders);
	const projects = getProjects();
	const index = projects.findIndex((item) => item.slug === params.slug);
	if (index < 0) error(404, 'Project not found');
	const project = projects[index];
	const originalStatus = getProjects('en').find((item) => item.slug === params.slug)!.status;
	const neighbour = (offset: number) => {
		const item = projects[(index + offset + projects.length) % projects.length];
		return { slug: item.slug, name: item.name, type: item.type, cover: item.cover };
	};
	return {
		translated: getProjects('id').some((item) => item.slug === params.slug),
		project: { ...project, originalStatus, lastmod: getProjectLastmod(project.slug) },
		previous: neighbour(-1),
		next: neighbour(1)
	};
};
