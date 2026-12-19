<script module lang="ts">
	type ThemePreference = 'light' | 'dark' | 'system';
	let preference = $state<ThemePreference>('system');
</script>

<script lang="ts">
	// Icons are inline SVG (Lucide's monitor, sun, moon paths). The Lucide components cost about
	// 40 ms of hydration on a throttled phone for six static icons.
	import { onMount } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';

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
			?.setAttribute('content', resolved === 'dark' ? '#1b1a17' : '#f7f7f1');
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

<div class="theme-toggle" role="group" aria-label={m.shared_theme_label()}>
	<button
		type="button"
		class:active={preference === 'system'}
		aria-pressed={preference === 'system'}
		aria-label={m.shared_theme_system_action()}
		title={m.shared_theme_system()}
		onclick={() => setPreference('system')}
	>
		<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
			<rect width="20" height="14" x="2" y="3" rx="2" /><path d="M8 21h8M12 17v4" />
		</svg>
	</button>
	<button
		type="button"
		class:active={preference === 'light'}
		aria-pressed={preference === 'light'}
		aria-label={m.shared_theme_light_action()}
		title={m.shared_theme_light()}
		onclick={() => setPreference('light')}
	>
		<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
			<circle cx="12" cy="12" r="4" /><path
				d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
			/>
		</svg>
	</button>
	<button
		type="button"
		class:active={preference === 'dark'}
		aria-pressed={preference === 'dark'}
		aria-label={m.shared_theme_dark_action()}
		title={m.shared_theme_dark()}
		onclick={() => setPreference('dark')}
	>
		<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
			<path
				d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
			/>
		</svg>
	</button>
</div>

<style>
	.icon {
		width: 0.875rem;
		height: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.1rem;
		border: 1px solid var(--rule);
		border-radius: 999px;
		padding: 0.16rem;
		transition: border-color 160ms ease;
	}
	.theme-toggle:hover {
		border-color: var(--ink);
	}
	button {
		display: grid;
		width: 1.75rem;
		height: 1.75rem;
		place-items: center;
		border: 0;
		border-radius: 999px;
		background: transparent;
		color: var(--ink-soft);
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}
	button:hover {
		color: var(--ink);
	}
	button.active {
		background: var(--ink);
		color: var(--paper);
	}
	@media (pointer: coarse) {
		button {
			width: 2.5rem;
			height: 2.5rem;
		}
	}
</style>
