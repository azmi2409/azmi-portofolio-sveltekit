import type { PageServerLoad } from './$types';
import { proofMetrics } from '#lib/data/fallback.ts';
import { getFeaturedProjects } from '#lib/server/projects.ts';
import { setIsrHeaders } from '#lib/server/isr.ts';

const homepageMetrics = proofMetrics.map((metric) =>
	metric.label === 'Working globally' ? { ...metric, value: 'Jakarta, Indonesia · remote' } : metric
);

export const load: PageServerLoad = async ({ setHeaders }) => {
	setIsrHeaders(setHeaders);
	const featuredProjects = getFeaturedProjects();

	return {
		featuredProjects,
		proofMetrics: homepageMetrics
	};
};
