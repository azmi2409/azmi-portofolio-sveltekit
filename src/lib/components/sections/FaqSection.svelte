<script lang="ts">
	import { faqItems } from '#lib/data/faq.ts';
</script>

<section class="mast">
	<p class="mono">Questions</p>
	<h1>Plain answers<span class="period">.</span></h1>
	<p class="deck">Who Azmi is, what KilatBot is, who it is for, and how to get in touch.</p>
</section>

<!-- Question and answer text must stay identical to the FAQPage JSON-LD built from faqItems. -->
{#each faqItems as item, index (item.question)}
	<section class="editorial" data-reveal style="--i: {Math.min(index, 3)}">
		<h2>{item.question}</h2>
		<p>
			{#each item.answer as part, partIndex (partIndex)}
				{#if part.href}
					{@const external = part.href.startsWith('http')}
					<a
						href={part.href}
						class="inline"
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
	</section>
{/each}

<div class="endcap"><a href="/contact">Ask something else</a></div>
