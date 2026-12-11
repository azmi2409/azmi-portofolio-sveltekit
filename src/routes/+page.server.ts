import type { PageServerLoad } from './$types';
import { getProjects } from '#lib/server/projects.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';

export const load: PageServerLoad = async ({ setHeaders }) => {
	setIsrHeaders(setHeaders);
	return { projectCount: getProjects().length };
};
