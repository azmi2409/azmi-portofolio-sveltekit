import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getProjectBySlug, getProjectLastmod, getProjects } from '#lib/server/projects.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';

// Let the hook resolve retired slugs and trailing slashes in one permanent redirect.
export const trailingSlash = 'ignore';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setIsrHeaders(setHeaders);
	const project = getProjectBySlug(params.slug);
	if (!project) throw error(404, 'Project not found');
	const projects = getProjects();
	const index = projects.findIndex((item) => item.slug === project.slug);
	const neighbour = (offset: number) => {
		const item = projects[(index + offset + projects.length) % projects.length];
		return { slug: item.slug, name: item.name, type: item.type, cover: item.cover };
	};
	return {
		project: { ...project, lastmod: getProjectLastmod(project.slug) },
		previous: neighbour(-1),
		next: neighbour(1)
	};
};
