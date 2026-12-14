import { defineConfig } from '@inlang/paraglide-js';

const paths = {
	'/': '/id',
	'/about': '/id/tentang',
	'/contact': '/id/kontak',
	'/services': '/id/layanan',
	'/projects': '/id/proyek',
	'/projects/:slug': '/id/proyek/:slug',
	'/blog': '/id/blog',
	'/blog/:slug': '/id/blog/:slug',
	'/faq': '/id/faq',
	// Localize unknown Indonesian URLs without exposing aliases of English routes.
	'/_missing/:path(.*)': '/id/:path(.*)'
};

export default defineConfig({
	outdir: './src/lib/paraglide',
	strategy: ['url', 'baseLocale'],
	trailingSlash: 'never',
	emitTsDeclarations: true,
	emitReadme: false,
	urlPatterns: Object.entries(paths).map(([pattern, translated]) => ({
		pattern,
		localized: [
			['en', pattern],
			['id', translated]
		] as [string, string][]
	}))
});
