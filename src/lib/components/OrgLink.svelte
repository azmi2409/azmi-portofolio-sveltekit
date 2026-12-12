<script lang="ts">
	import { orgs, type OrgKey } from '#lib/data/orgs.ts';

	// A company mention: small mark + name, linked to the company. `label` overrides the name
	// (e.g. "FutureLab.my"). The mark is decorative; the link text carries the name.
	let { org, label }: { org: OrgKey; label?: string } = $props();
	const item = $derived(orgs[org]);
</script>

<a href={item.href} target="_blank" rel="noreferrer" class="org">
	{#if item.mark === 'kilat'}<svg viewBox="0 0 100 100" aria-hidden="true">
			<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
				d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
			/>
		</svg>{:else if item.mark}<img src={item.mark} alt="" width="64" height="64" />{/if}{label ??
		item.name}
</a>

<style>
	.org {
		white-space: nowrap;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.18em;
		transition: color 160ms ease;
	}
	.org:hover {
		color: var(--blue);
	}
	.org img,
	.org svg {
		display: inline-block;
		width: 0.9em;
		height: 0.9em;
		margin-right: 0.24em;
		vertical-align: -0.1em;
		border-radius: 0.15em;
		object-fit: contain;
		transition: rotate 300ms var(--ease-out);
	}
	.org svg {
		fill: var(--blue);
	}
	/* Dark logos (Turing, Automa8e) vanish on the dark page; give image marks a light chip. */
	:global(.dark) .org img {
		padding: 0.06em;
		background: #f4f4ee;
	}
	.org:hover img,
	.org:hover svg {
		rotate: -10deg;
	}
	/* On the blue slab the blue bolt would vanish. */
	:global(.slab) .org svg,
	:global(.feature) .org svg {
		fill: currentColor;
	}
</style>
