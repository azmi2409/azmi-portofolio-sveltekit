<script lang="ts">
	import { faqItems } from '#lib/data/faq.ts';

	// The dedicated /faq page uses the heading as its h1; on the home page the FAQ is not shown.
	// Question text and answers must stay identical to the FAQPage JSON-LD built from faqItems.
	let { standalone = false }: { standalone?: boolean } = $props();
</script>

<section id="faq" class="faq" aria-labelledby="faq-heading">
	<div class="faq-head">
		<svelte:element this={standalone ? 'h1' : 'h2'} id="faq-heading" data-reveal>
			Plain answers
		</svelte:element>
		<p data-reveal style="--i: 1">
			Who Azmi is, what KilatBot is, who it is for, and how to get in touch.
		</p>
	</div>
	<div class="faq-text">
		{#each faqItems as item, index (item.question)}
			<article data-reveal style="--i: {Math.min(index, 4)}">
				<h2>{item.question}</h2>
				<p>
					{#each item.answer as part, partIndex (partIndex)}
						{#if part.href}
							{@const external = part.href.startsWith('http')}
							<a
								href={part.href}
								class="link-sweep"
								target={external ? '_blank' : undefined}
								rel={external ? 'noreferrer' : undefined}
							>
								{part.text}
							</a>
						{:else}
							{part.text}
						{/if}
					{/each}
				</p>
			</article>
		{/each}
	</div>
</section>

<style>
	.faq {
		display: grid;
		gap: var(--space-xl);
		padding: var(--page-top) var(--margin) var(--section-gap);
	}
	.faq-head {
		display: grid;
		align-content: start;
		gap: var(--space-m);
	}
	.faq-head :global(h1),
	.faq-head :global(h2) {
		font-size: var(--step-title);
		line-height: 1;
	}
	.faq-head p {
		max-width: 26rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}
	.faq-text {
		display: grid;
		gap: var(--space-l);
	}
	article h2 {
		font-size: var(--step-body);
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.4;
	}
	article p {
		margin-top: 0.35rem;
		max-width: 38rem;
	}

	@media (min-width: 1024px) {
		.faq {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
		}
		.faq-head {
			position: sticky;
			top: 7rem;
		}
		.faq-text {
			display: block;
			columns: 2;
			column-gap: var(--space-xl);
		}
		article {
			break-inside: avoid;
			margin-bottom: var(--space-l);
		}
	}
</style>
