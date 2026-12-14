import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import en from './messages/en.json' with { type: 'json' };
import id from './messages/id.json' with { type: 'json' };

// Paraglide otherwise silently falls back to English for missing translations.
for (const key of new Set([...Object.keys(en), ...Object.keys(id)])) {
	const variables = [en, id].map((catalog: Record<string, string>) => {
		if (!catalog[key]?.trim()) throw new Error(`Missing translation: ${key}`);
		return catalog[key]
			.match(/\{\w+\}/g)
			?.sort()
			.join();
	});
	if (variables[0] !== variables[1]) throw new Error(`Mismatched translation parameters: ${key}`);
}

export default defineConfig({
	plugins: [
		paraglideVitePlugin({ project: './project.inlang' }),
		tailwindcss(),
		mdsvex({ extensions: ['.mdx'], smart_punctuation: true, heading_ids: true }),
		sveltekit({
			extensions: ['.svelte', '.mdx'],
			preprocess: [vitePreprocess()],
			adapter: adapter({ runtime: 'nodejs24.x' })
		}),
		devtoolsJson()
	]
});
