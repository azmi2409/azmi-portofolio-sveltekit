<script module lang="ts">
	type ThemePreference = 'light' | 'dark' | 'system';
	let preference = $state<ThemePreference>('system');
</script>

<script lang="ts">
	import { Monitor, Moon, Sun } from '@lucide/svelte';
	import { onMount } from 'svelte';

	function isThemePreference(value: string | null): value is ThemePreference {
		return value === 'light' || value === 'dark' || value === 'system';
	}

	function applyTheme(value: ThemePreference) {
		const resolved =
			value === 'system'
				? window.matchMedia('(prefers-color-scheme: dark)').matches
					? 'dark'
					: 'light'
				: value;
		const root = document.documentElement;

		root.classList.toggle('light', resolved === 'light');
		root.classList.toggle('dark', resolved === 'dark');
		root.dataset.theme = value;
		root.style.colorScheme = resolved;
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', resolved === 'dark' ? '#0b0b0a' : '#f7f7f6');
	}

	function setPreference(value: ThemePreference) {
		preference = value;
		applyTheme(value);
		try {
			localStorage.setItem('theme-preference', value);
		} catch {
			// Keep theme switching usable when browser storage is blocked.
		}
	}

	onMount(() => {
		try {
			const saved = localStorage.getItem('theme-preference');
			if (isThemePreference(saved)) preference = saved;
		} catch {
			// Use the in-memory preference when browser storage is blocked.
		}
		applyTheme(preference);

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleSystemChange = () => {
			if (preference === 'system') applyTheme(preference);
		};
		mediaQuery.addEventListener('change', handleSystemChange);
		return () => mediaQuery.removeEventListener('change', handleSystemChange);
	});
</script>

<div class="theme-toggle" role="group" aria-label="Color theme">
	<button
		type="button"
		class:active={preference === 'system'}
		aria-pressed={preference === 'system'}
		aria-label="Use system theme"
		title="System theme"
		onclick={() => setPreference('system')}
	>
		<Monitor class="h-3.5 w-3.5" aria-hidden="true" />
	</button>
	<button
		type="button"
		class:active={preference === 'light'}
		aria-pressed={preference === 'light'}
		aria-label="Use light theme"
		title="Light theme"
		onclick={() => setPreference('light')}
	>
		<Sun class="h-3.5 w-3.5" aria-hidden="true" />
	</button>
	<button
		type="button"
		class:active={preference === 'dark'}
		aria-pressed={preference === 'dark'}
		aria-label="Use dark theme"
		title="Dark theme"
		onclick={() => setPreference('dark')}
	>
		<Moon class="h-3.5 w-3.5" aria-hidden="true" />
	</button>
</div>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.1rem;
		border-radius: 999px;
		background: var(--surface-2);
		padding: 0.2rem;
	}
	button {
		display: grid;
		width: 2.25rem;
		height: 2.25rem;
		place-items: center;
		border: 0;
		border-radius: 999px;
		background: transparent;
		color: var(--soft);
		cursor: pointer;
		transition:
			background-color var(--t-hover) ease,
			color var(--t-hover) ease,
			transform var(--t-press) var(--ease-out);
	}
	button:active {
		transform: scale(0.94);
	}
	@media (hover: hover) {
		button:hover {
			color: var(--foreground);
		}
	}
	button.active {
		background: var(--background);
		color: var(--signal);
	}
	@media (pointer: coarse) {
		button {
			width: 2.75rem;
			height: 2.75rem;
		}
	}
</style>
