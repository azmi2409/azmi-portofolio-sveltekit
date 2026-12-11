import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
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
