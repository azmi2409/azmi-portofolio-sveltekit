<script lang="ts">
	// An external brand link with its small logo set inline before the name, sized to the text.
	let { brand }: { brand: 'futurelab' | 'kilatbot' } = $props();
</script>

{#if brand === 'futurelab'}
	<a href="https://futurelab.my" target="_blank" rel="noreferrer" class="brand link-sweep">
		<img src="/assets/futurelab-mark.webp" alt="" width="32" height="32" />FutureLab
	</a>
{:else}
	<a href="https://kilat.host" target="_blank" rel="noreferrer" class="brand link-sweep">
		<svg viewBox="0 0 100 100" aria-hidden="true">
			<path d="M50.07 5.50L30.79 56.00L51.79 56.00L37.74 92.78A44.5 44.5 0 0 1 50.07 5.50Z" /><path
				d="M49.93 94.50L69.21 44.00L48.21 44.00L62.26 7.22A44.5 44.5 0 0 1 49.93 94.50Z"
			/>
		</svg>KilatBot
	</a>
{/if}

<style>
	.brand {
		white-space: nowrap;
	}
	.brand img,
	.brand svg {
		display: inline-block;
		width: 0.95em;
		height: 0.95em;
		margin-right: 0.28em;
		vertical-align: -0.12em;
		border-radius: 0.2em;
		transition: transform var(--t-hover) var(--ease-out);
	}
	.brand svg {
		fill: var(--signal);
	}
	@media (hover: hover) {
		.brand:hover img,
		.brand:hover svg {
			transform: rotate(-8deg) scale(1.12);
		}
	}
</style>
