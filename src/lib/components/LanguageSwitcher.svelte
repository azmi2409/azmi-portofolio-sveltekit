<script lang="ts">
	import { page } from '$app/state';
	import { LANGUAGE_SWITCH_KEY } from '#lib/vercel.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, locales } from '#lib/paraglide/runtime.js';
	import { href } from '#lib/i18n.ts';

	const current = getLocale();
</script>

{#if page.status === 200 && page.data.translated !== false}
	<nav class="mono" aria-label={m.nav_language()}>
		{#each locales as lang, index (lang)}
			{#if index}<span aria-hidden="true">/</span>{/if}
			{#if lang === current}
				<strong aria-current="page">{lang}</strong>
			{:else}
				<a
					href={href(page.url.pathname + page.url.search, lang)}
					{lang}
					hreflang={lang}
					aria-label={lang === 'id' ? 'ID — Bahasa Indonesia' : 'EN — English'}
					data-sveltekit-reload
					onclick={() => {
						try {
							sessionStorage.setItem(LANGUAGE_SWITCH_KEY, lang);
						} catch {
							// Storage blocked: navigate anyway, uncounted.
						}
					}}
				>
					{lang}
				</a>
			{/if}
		{/each}
	</nav>
{/if}

<style>
	nav {
		display: flex;
		align-items: center;
		white-space: nowrap;
	}
	a,
	strong {
		display: inline-flex;
		align-items: center;
		line-height: 1;
		padding: 0.42rem 0.35rem;
	}
	strong {
		color: var(--blue);
	}
	a:hover {
		text-decoration: underline;
	}
	span {
		color: var(--ink-soft);
	}
</style>
