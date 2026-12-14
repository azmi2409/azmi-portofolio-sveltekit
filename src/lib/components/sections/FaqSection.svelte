<script lang="ts">
	import { faqItems } from '#lib/data/faq.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { href } from '#lib/i18n.ts';

	const items = faqItems();
</script>

<section class="mast">
	<p class="mono">{m.shared_questions()}</p>
	<h1>{m.shared_faq_heading()}<span class="period">.</span></h1>
	<p class="deck">{m.shared_faq_deck()}</p>
</section>

<!-- Question and answer text must stay identical to the FAQPage JSON-LD built from faqItems. -->
{#each items as item, index (item.question)}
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

<div class="endcap"><a href={href('/contact')}>{m.shared_faq_more()}</a></div>
