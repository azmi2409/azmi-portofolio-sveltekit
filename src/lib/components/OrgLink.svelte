<script lang="ts">
	import { orgs, type Org, type OrgKey } from '#lib/data/orgs.ts';

	// A company mention: small mark + name, linked to the company. `label` overrides the name
	// (e.g. "FutureLab.my"). The mark is decorative; the link text carries the name.
	// Orgs with a `preview` show a small card (homepage screenshot + one line) on hover or focus;
	// on touch screens the link simply navigates.
	let { org, label }: { org: OrgKey; label?: string } = $props();
	const item: Org = $derived(orgs[org]);
	const host = $derived(new URL(item.href).host);
	// The screenshot loads on first hover or focus, so pages that only mention a company pay nothing.
	let armed = $state(false);
	// Flip the card horizontally near the right edge and below the link near the top/sticky nav.
	let flip = $state(false);
	let below = $state(false);
	function arm(event: Event) {
		armed = true;
		const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
		flip = box.left + 256 > document.documentElement.clientWidth;
		const spaceAbove = box.top - 72;
		const spaceBelow = window.innerHeight - box.bottom;
		below = spaceAbove < 240 && spaceBelow > spaceAbove;
	}
</script>

<!-- prettier-ignore -->
<a href={item.href} target="_blank" rel="noreferrer" class="org" class:flip class:below onpointerenter={item.preview ? arm : undefined} onfocus={item.preview ? arm : undefined}>{#if item.mark === 'kilat'}<svg class="kilat-mark" viewBox="0 0 100 100" aria-hidden="true"><path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z" /></svg>{:else if item.mark === 'rails'}<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="18" fill="#CC0000" /><path d="M22 82C26 46 53 29 82 36L79 47C57 42 40 53 38 82Z" fill="#fff" /><circle cx="24" cy="54" r="4.5" fill="#fff" /><circle cx="36" cy="36" r="4.5" fill="#fff" /><circle cx="56" cy="24" r="4.5" fill="#fff" /><circle cx="77" cy="23" r="4.5" fill="#fff" /></svg>{:else if item.mark === 'typescript'}<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="18" fill="#3178C6" /><path d="M21 53h31v8.5H41V88h-9.5V61.5H21V53Zm44.2 35.8c-5.4 0-10.3-1.4-13.2-3.4v-9.6c3.2 2.4 7.7 4.4 12.6 4.4 4.5 0 7-1.6 7-4.3 0-2.6-2-3.8-7.4-5.7-8.4-2.8-12.5-6.2-12.5-12.6 0-7.4 6.2-12.7 15.6-12.7 4.8 0 8.8 1.1 11.7 2.8v9.2c-2.8-1.9-6.6-3.4-10.9-3.4-4.2 0-6.6 1.5-6.6 4 0 2.5 2.1 3.7 7.6 5.6 8.3 2.8 12.4 6.1 12.4 12.7 0 7.9-6.1 13-16.3 13Z" fill="#fff" /></svg>{:else if item.mark === 'go'}<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="18" fill="#00ADD8" /><path d="M36.5 68.5c-11.2 0-18.8-7.6-18.8-18.5s7.8-18.5 19.2-18.5c6.5 0 11.8 2.4 15 6.8l-7.2 5.4c-1.8-2.3-4.6-3.7-7.8-3.7-5.8 0-9.6 4-9.6 10s3.8 10 9.6 10c4.1 0 7.2-1.8 8.3-4.9h-8.5v-7.5h18.1v3.3c0 10.6-7.3 17.6-18.3 17.6Zm31.7 0c-10.9 0-18.5-7.6-18.5-18.5s7.6-18.5 18.5-18.5 18.5 7.6 18.5 18.5-7.6 18.5-18.5 18.5Zm0-8.6c5.4 0 9-4 9-9.9s-3.6-9.9-9-9.9-9 4-9 9.9 3.6 9.9 9 9.9Z" fill="#fff" /></svg>{:else if item.mark}<img src={item.mark} alt="" width="64" height="64" />{/if}{label ?? item.name}{#if item.preview}<span class="preview" aria-hidden="true">{#if armed}<img src={item.preview.image} alt="" width="480" height="300" />{:else}<span class="preview-img"></span>{/if}<span class="preview-text"><span class="preview-host">{host}</span><span>{item.preview.line()}</span></span></span>{/if}</a>

<style>
	.org {
		position: relative;
		white-space: nowrap;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.18em;
		transition: color 160ms ease;
	}
	.org:hover {
		color: var(--blue);
	}
	.org > img,
	.org > svg {
		display: inline-block;
		width: 0.9em;
		height: 0.9em;
		margin-right: 0.24em;
		vertical-align: -0.1em;
		border-radius: 0.15em;
		object-fit: contain;
		transition: rotate 300ms var(--ease-out);
	}
	.org > svg.kilat-mark {
		fill: var(--blue);
	}
	/* Dark logos (Turing, Automa8e) vanish on the dark page; give image marks a light chip. */
	:global(.dark) .org > img {
		padding: 0.06em;
		background: #f4f4ee;
	}
	.org:hover > img,
	.org:hover > svg {
		rotate: -10deg;
	}
	/* On the blue slab the blue bolt would vanish. */
	:global(.slab) .org > svg.kilat-mark,
	:global(.feature) .org > svg.kilat-mark {
		fill: currentColor;
	}

	.preview {
		display: none;
	}
	/* Cards live only on wide, hover-capable screens. A hidden card would still take up layout
	   space and widen the page, so it is not displayed until its link is hovered or focused. */
	@media (hover: hover) and (pointer: fine) and (min-width: 720px) {
		.preview {
			position: absolute;
			z-index: 30;
			bottom: calc(100% + 0.6rem);
			left: 0;
			display: none;
			width: 15rem;
			overflow: hidden;
			border: 1px solid var(--rule);
			background: var(--paper);
			color: var(--ink);
			box-shadow: 6px 6px 0 var(--blue);
			font: 400 0.8rem/1.4 var(--font-sans);
			letter-spacing: 0;
			text-align: left;
			white-space: normal;
			pointer-events: none;
			animation: preview-in 260ms var(--ease-out) 120ms both;
		}
		.org.flip .preview {
			right: 0;
			left: auto;
			transform-origin: bottom right;
		}
		.org.below .preview {
			top: calc(100% + 0.6rem);
			bottom: auto;
			transform-origin: top left;
		}
		.org.below.flip .preview {
			transform-origin: top right;
		}
		.org:hover .preview,
		.org:focus-visible .preview {
			display: block;
		}
		@keyframes preview-in {
			from {
				opacity: 0;
				translate: 0 6px;
				scale: 0.97;
			}
		}
		.preview img,
		.preview-img {
			display: block;
			width: 100%;
			height: auto;
			aspect-ratio: 8 / 5;
			border-bottom: 1px solid var(--rule);
			background: var(--paper-2);
		}
		.preview-text {
			display: grid;
			gap: 0.15rem;
			padding: 0.6rem 0.75rem 0.7rem;
		}
		.preview-host {
			color: var(--blue);
			font: 400 0.7rem/1.4 var(--font-mono);
			letter-spacing: 0.04em;
			text-transform: uppercase;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.preview {
			animation: none;
		}
	}
</style>
