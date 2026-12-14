<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import LocalTime from './LocalTime.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { notify } from '#lib/fx.svelte.ts';

	import { m } from '#lib/paraglide/messages.js';
	import { navigation, href } from '#lib/i18n.ts';
	import LanguageSwitcher from './LanguageSwitcher.svelte';

	const navItems = navigation();
	const pathname = $derived(page.url.pathname);
	let menu: HTMLDivElement;

	afterNavigate(() => menu?.hidePopover());
	// The menu is mobile-only; growing past the breakpoint closes it.
	$effect(() => {
		const desktop = matchMedia('(min-width: 960px)');
		const close = () => desktop.matches && menu?.hidePopover();
		desktop.addEventListener('change', close);
		return () => desktop.removeEventListener('change', close);
	});

	// Five quick clicks on the mark drop its period and say hello.
	let clicks = 0;
	let clickTimer: ReturnType<typeof setTimeout> | undefined;
	let dropped = $state(false);
	function onMark() {
		clearTimeout(clickTimer);
		clickTimer = setTimeout(() => (clicks = 0), 1200);
		if (++clicks < 5) return;
		clicks = 0;
		dropped = false;
		requestAnimationFrame(() => (dropped = true));
		notify(m.nav_easter(), href('/contact'));
	}

	function isActive(href: string) {
		return pathname === href || pathname.startsWith(`${href}/`);
	}
</script>

<header class="site-header">
	<div class="bar wrap">
		<a href={href('/')} class="mark" aria-label={m.nav_home()} onclick={onMark}>
			am<span class="period" class:dropped>.</span>
		</a>
		<LocalTime class="clock mono" />
		<nav class="links" aria-label={m.nav_main()}>
			{#each navItems as item (item.href)}
				<a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.name}</a>
			{/each}
		</nav>
		<div class="tools">
			<LanguageSwitcher />
			<ThemeToggle />
			<button
				type="button"
				class="menu-button mono"
				popovertarget="site-menu"
				aria-controls="site-menu"
			>
				Menu
			</button>
		</div>
	</div>
	<div id="site-menu" popover bind:this={menu} class="menu">
		<nav aria-label={m.nav_mobile()}>
			{#each navItems as item (item.href)}
				<a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.name}</a>
			{/each}
		</nav>
		<div class="menu-theme"><ThemeToggle /></div>
		<button type="button" class="mono close" popovertarget="site-menu" popovertargetaction="hide">
			{m.nav_close()}
		</button>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		z-index: 40;
		top: 0;
		background: color-mix(in srgb, var(--paper) 92%, transparent);
		backdrop-filter: blur(8px);
	}
	.bar {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 1rem;
		height: 4.3rem;
		border-bottom: 1px solid var(--rule);
	}
	.mark {
		font: 900 1.56rem/1 var(--font-sans);
		letter-spacing: -0.08em;
	}
	.mark .period {
		display: inline-block;
	}
	.mark .dropped {
		animation: drop 1100ms cubic-bezier(0.3, 0, 0.3, 1);
	}
	@keyframes drop {
		30% {
			translate: 0 1.6rem;
		}
		50% {
			translate: 0 0.2rem;
		}
		65% {
			translate: 0 0.9rem;
		}
		80% {
			translate: 0 0;
		}
		90% {
			translate: 0 0.3rem;
		}
	}
	.bar :global(.clock) {
		justify-self: center;
		color: var(--ink-soft);
		font-size: 0.8rem;
	}
	.links {
		display: none;
		gap: clamp(0.85rem, 1.65vw, 1.6rem);
	}
	.links a,
	.menu a {
		padding-block: 0.2rem;
		border-bottom: 2px solid transparent;
		transition:
			color 160ms ease,
			border-color 160ms ease;
	}
	.links a:hover {
		color: var(--blue);
	}
	.links a[aria-current='page'],
	.menu a[aria-current='page'] {
		border-color: var(--blue);
	}
	.tools {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.menu-button,
	.close {
		min-height: 2.5rem;
		padding: 0 0.9rem;
		border: 1px solid var(--rule);
		border-radius: 999px;
		background: transparent;
	}
	.menu-button:hover,
	.close:hover {
		border-color: var(--ink);
	}

	.menu {
		inset: 0 0 auto auto;
		width: min(22rem, 100%);
		height: 100dvh;
		margin: 0;
		padding: 1.25rem 1.5rem;
		border: 0;
		border-left: 1px solid var(--rule);
		background: var(--paper);
		color: var(--ink);
	}
	.menu::backdrop {
		background: rgb(19 23 21 / 0.55);
	}
	.menu nav {
		display: grid;
		gap: 0.4rem;
		margin-top: 3.5rem;
	}
	.menu a {
		width: fit-content;
		font: 400 2.4rem/1.15 var(--font-serif);
		letter-spacing: -0.04em;
	}
	.menu-theme {
		margin-top: 2rem;
	}
	.close {
		position: absolute;
		top: 1rem;
		right: 1.25rem;
	}

	@media (max-width: 720px) {
		.bar {
			height: 3.5rem;
			grid-template-columns: auto 1fr;
		}
		.bar :global(.clock) {
			display: none;
		}
		.tools {
			justify-self: end;
		}
		.tools :global(.theme-toggle) {
			display: none;
		}
	}
	@media (min-width: 960px) and (max-width: 1170px) {
		.bar :global(.clock) {
			display: none;
		}
		.links {
			justify-self: end;
		}
		.tools {
			grid-column: 4;
		}
	}
	@media (min-width: 960px) {
		.bar {
			grid-template-columns: auto 1fr auto auto;
		}
		.links {
			display: flex;
		}
		.menu-button {
			display: none;
		}
	}
</style>
