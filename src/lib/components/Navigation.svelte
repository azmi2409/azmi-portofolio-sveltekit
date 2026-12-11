<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { workEmailLink } from '#lib/config/socialLinks.ts';

	const navItems = [
		{ name: 'Projects', href: '/projects' },
		{ name: 'About', href: '/about' },
		{ name: 'Questions', href: '/faq' }
	];
	let mobileOpen = $state(false);
	let scrolled = $state(false);
	let tucked = $state(false);
	let header: HTMLElement;
	let mobileMenu: HTMLDivElement;
	const pathname = $derived(page.url.pathname);

	afterNavigate(() => mobileMenu?.hidePopover());

	onMount(() => {
		const desktop = window.matchMedia('(min-width: 900px)');
		const closeOnDesktop = () => {
			if (desktop.matches) mobileMenu.hidePopover();
		};
		desktop.addEventListener('change', closeOnDesktop);

		let lastY = scrollY;
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const y = Math.max(0, scrollY);
				scrolled = y > 24;
				// Tuck away while reading downward; return on any upward scroll.
				if (Math.abs(y - lastY) > 6) {
					tucked = y > 240 && y > lastY && !header.contains(document.activeElement);
					lastY = y;
				}
			});
		};
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			desktop.removeEventListener('change', closeOnDesktop);
			removeEventListener('scroll', onScroll);
		};
	});

	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
</script>

<header
	bind:this={header}
	class="site-header"
	class:scrolled
	class:tucked={tucked && !mobileOpen}
	onfocusin={() => (tucked = false)}
>
	<nav class="bar" aria-label="Main navigation">
		<a href="/" class="brand" aria-label="Azmi Muwahid home">
			<img src="/assets/azmi-logo.webp" alt="" width="512" height="512" /><span>Azmi Muwahid</span>
		</a>

		<ul class="links">
			{#each navItems as item (item.href)}
				<li>
					<a
						href={item.href}
						aria-current={isActive(item.href) ? 'page' : undefined}
						class="link-sweep"
					>
						{item.name}
					</a>
				</li>
			{/each}
		</ul>

		<div class="actions">
			<div class="theme"><ThemeToggle /></div>
			<a href={workEmailLink.href} class="button-primary talk">Let’s talk</a>
			<button
				type="button"
				class="menu-button"
				popovertarget="mobile-navigation"
				aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
				aria-controls="mobile-navigation"
			>
				{mobileOpen ? 'Close' : 'Menu'}
			</button>
		</div>

		<div
			id="mobile-navigation"
			class="mobile-menu"
			bind:this={mobileMenu}
			popover="auto"
			ontoggle={(event) => (mobileOpen = event.newState === 'open')}
		>
			{#each [...navItems, { name: 'Contact', href: '/contact' }] as item, index (item.href)}
				<a
					href={item.href}
					class="mobile-link"
					style:--i={index}
					onclick={() => mobileMenu.hidePopover()}
					aria-current={isActive(item.href) ? 'page' : undefined}
				>
					{item.name}
				</a>
			{/each}
			<div class="mobile-foot">
				<ThemeToggle />
				<a href={workEmailLink.href} class="button-primary">Let’s talk</a>
			</div>
		</div>
	</nav>
</header>

<style>
	.site-header {
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		view-transition-name: site-nav;
		transition:
			translate 500ms var(--ease-out),
			background-color 300ms ease;
	}
	.site-header.scrolled {
		background: var(--background);
	}
	.site-header.tucked {
		translate: 0 -100%;
	}
	.bar {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: var(--space-m);
		min-height: 4.25rem;
		padding: 0.5rem var(--margin);
	}
	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		width: fit-content;
		font-size: var(--step-body);
		font-weight: 650;
		letter-spacing: -0.02em;
		transition: color var(--t-hover) ease;
	}
	.brand img {
		width: 2.4rem;
		height: 2.4rem;
		flex: none;
		border-radius: 0.7rem;
		background: #111827;
		object-fit: contain;
		transition: rotate 600ms var(--ease-out);
	}
	@media (hover: hover) {
		.brand:hover {
			color: var(--signal);
		}
		.brand:hover img {
			rotate: -8deg;
		}
	}
	.links {
		display: none;
		gap: var(--space-l);
		list-style: none;
		font-size: var(--step-small);
		font-weight: 500;
	}
	.links a {
		text-decoration-color: transparent;
	}
	.links a[aria-current='page'] {
		color: var(--signal);
	}
	.actions {
		display: flex;
		align-items: center;
		gap: var(--space-s);
	}
	.theme,
	.talk {
		display: none;
	}
	.talk {
		min-height: 2.5rem;
		padding-block: 0.5rem;
	}

	.menu-button {
		min-height: 2.75rem;
		border-radius: 999px;
		padding: 0 1.1rem;
		background: var(--surface-2);
		color: var(--foreground);
		font-size: var(--step-small);
		font-weight: 600;
		cursor: pointer;
		transition: transform var(--t-press) var(--ease-out);
	}
	.menu-button:active {
		transform: scale(0.97);
	}

	.mobile-menu {
		position: fixed;
		inset: 4.25rem 0 auto;
		display: none;
		width: auto;
		max-height: calc(100dvh - 4.25rem);
		margin: 0;
		overflow-y: auto;
		padding: var(--space-s) var(--margin) var(--space-l);
		border: 0;
		background: var(--background);
		color: var(--foreground);
	}
	.mobile-menu:popover-open {
		display: grid;
	}
	.mobile-link {
		padding-block: 0.45rem;
		font-size: clamp(2.25rem, 11vw, 3.25rem);
		font-weight: 650;
		letter-spacing: -0.045em;
		line-height: 1.05;
	}
	.mobile-link[aria-current='page'] {
		color: var(--signal);
	}
	.mobile-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
		padding-top: var(--space-l);
	}
	@media (prefers-reduced-motion: no-preference) {
		.mobile-menu:popover-open .mobile-link {
			animation: link-in 600ms var(--ease-out) both;
			animation-delay: calc(var(--i) * 60ms + 60ms);
		}
	}
	@keyframes link-in {
		from {
			opacity: 0;
			translate: 0 1rem;
		}
	}

	@media (min-width: 900px) {
		.bar {
			grid-template-columns: 1fr auto 1fr;
		}
		.links {
			display: flex;
		}
		.actions {
			justify-self: end;
		}
		.theme,
		.talk {
			display: block;
		}
		.talk {
			display: inline-flex;
		}
		.menu-button,
		.mobile-menu:popover-open {
			display: none;
		}
	}
</style>
