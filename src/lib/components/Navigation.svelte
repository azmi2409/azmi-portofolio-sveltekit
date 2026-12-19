<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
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
	<div class="bar">
		<a href={href('/')} class="mark" aria-label={m.nav_home()} onclick={onMark}>
			am<span class="period" class:dropped>.</span>
		</a>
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
		padding: 0.85rem 0.75rem 0;
		pointer-events: none;
	}
	.bar {
		pointer-events: auto;
		width: 100%;
		max-width: 56rem;
		margin-inline: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem;
		min-height: 3.35rem;
		padding: 0.35rem 0.5rem 0.35rem 1.25rem;
		border: 1px solid var(--glass-border);
		border-radius: 999px;
		background: var(--glass-bg);
		backdrop-filter: blur(18px) saturate(165%);
		-webkit-backdrop-filter: blur(18px) saturate(165%);
		box-shadow: var(--glass-shadow);
		transition:
			border-color 200ms ease,
			box-shadow 200ms ease;
	}
	.mark {
		display: inline-flex;
		align-items: center;
		flex: none;
		font: 900 1.42rem/1 var(--font-sans);
		letter-spacing: -0.08em;
		white-space: nowrap;
		transform: translateY(-0.04em);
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
	.links {
		display: none;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 0.15rem;
	}
	.links a {
		display: inline-flex;
		align-items: center;
		padding: 0.42rem 0.68rem;
		border-radius: 999px;
		font-size: 0.88rem;
		line-height: 1;
		color: var(--ink-soft);
		transition:
			color 160ms ease,
			background-color 160ms ease;
	}
	.links a:hover {
		color: var(--ink);
		background: color-mix(in srgb, var(--ink) 6%, transparent);
	}
	.links a[aria-current='page'] {
		color: var(--blue);
		background: color-mix(in srgb, var(--blue) 10%, transparent);
		font-weight: 500;
	}
	.menu a {
		padding-block: 0.2rem;
		border-bottom: 2px solid transparent;
		transition:
			color 160ms ease,
			border-color 160ms ease;
	}
	.menu a[aria-current='page'] {
		border-color: var(--blue);
	}
	.tools {
		display: flex;
		align-items: center;
		flex: none;
		gap: 0.45rem;
	}
	.menu-button,
	.close {
		min-height: 2.35rem;
		padding: 0 0.9rem;
		border: 1px solid var(--hairline-strong);
		border-radius: 999px;
		background: transparent;
		transition:
			border-color 160ms ease,
			background-color 160ms ease;
	}
	.menu-button:hover,
	.close:hover {
		border-color: var(--ink);
		background: color-mix(in srgb, var(--ink) 5%, transparent);
	}

	.menu {
		pointer-events: auto;
		inset: 0 0 auto auto;
		width: min(22rem, 100%);
		height: 100dvh;
		margin: 0;
		padding: 1.25rem 1.5rem;
		border: 0;
		border-left: 1px solid var(--hairline-strong);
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
		.site-header {
			padding: 0.55rem 0.6rem 0;
		}
		.bar {
			min-height: 3.1rem;
			padding: 0.28rem 0.4rem 0.28rem 1.05rem;
		}
		.tools :global(.theme-toggle) {
			display: none;
		}
	}
	@media (min-width: 960px) {
		.bar {
			width: fit-content;
			gap: 1.5rem;
		}
		.links {
			display: flex;
		}
		.menu-button {
			display: none;
		}
	}
</style>
