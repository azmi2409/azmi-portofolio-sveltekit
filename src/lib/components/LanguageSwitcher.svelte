<script lang="ts">
	import { page } from '$app/state';
	import { track } from '@vercel/analytics';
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
					onclick={() => track('language_switch', { to: lang })}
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
		padding: 0.75rem 0.42rem;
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
