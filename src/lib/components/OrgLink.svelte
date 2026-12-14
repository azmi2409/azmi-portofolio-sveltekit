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
	// Flip the card to the link's right edge when it would run past the window.
	let flip = $state(false);
	function arm(event: Event) {
		armed = true;
		const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
		flip = box.left + 256 > document.documentElement.clientWidth;
	}
</script>

<!-- prettier-ignore -->
<a href={item.href} target="_blank" rel="noreferrer" class="org" class:flip onpointerenter={item.preview ? arm : undefined} onfocus={item.preview ? arm : undefined}>{#if item.mark === 'kilat'}<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z" /></svg>{:else if item.mark}<img src={item.mark} alt="" width="64" height="64" />{/if}{label ?? item.name}{#if item.preview}<span class="preview" aria-hidden="true">{#if armed}<img src={item.preview.image} alt="" width="480" height="300" />{:else}<span class="preview-img"></span>{/if}<span class="preview-text"><span class="preview-host">{host}</span><span>{item.preview.line()}</span></span></span>{/if}</a>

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
	.org > svg {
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
	:global(.slab) .org > svg,
	:global(.feature) .org > svg {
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
