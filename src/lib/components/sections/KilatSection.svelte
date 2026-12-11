<script lang="ts">
	import { onMount } from 'svelte';
	import GoldenField from '#lib/components/GoldenField.svelte';
	import { kilatTemplates, matchTemplate, signUpUrl } from '#lib/data/kilat-templates.ts';

	const examples = [
		'plan posts for my coffee shop',
		'follow up on this week’s quotes',
		'build a landing page'
	];
	let task = $state('summarise last week’s sales');
	const match = $derived(matchTemplate(task));

	// 0 → 1 as the section crosses the viewport; the 3D field gathers into the Kilat mark.
	let section: HTMLElement;
	let progress = $state(0);
	onMount(() => {
		let frame = 0;
		const update = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const box = section.getBoundingClientRect();
				const travel = innerHeight + box.height * 0.2;
				progress = Math.max(0, Math.min(1, (innerHeight - box.top) / travel));
			});
		};
		update();
		addEventListener('scroll', update, { passive: true });
		addEventListener('resize', update);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener('scroll', update);
			removeEventListener('resize', update);
		};
	});
</script>

<section id="kilatbot" class="kilat" bind:this={section} aria-labelledby="kilat-heading">
	<div class="kilat-copy">
		<h2 id="kilat-heading" data-reveal>KilatBot</h2>
		<p class="kilat-lead" data-reveal style="--i: 1">
			My company builds AI agents a business shapes to its own work. They remember, run on a
			schedule, use their own browser and computer, and ask before anything risky.
		</p>

		<div class="try" data-ui data-reveal style="--i: 2">
			<label for="kilat-task" class="try-label">Give an agent a job</label>
			<input
				id="kilat-task"
				class="try-input"
				type="text"
				bind:value={task}
				autocomplete="off"
				spellcheck="false"
				maxlength="80"
			/>
			<div class="try-answer" aria-live="polite">
				<p class="try-template">{match.name}</p>
				<p>Day one: {match.dayOne} Then: {match.then}</p>
				<a class="button-primary" href={signUpUrl(match.slug)} target="_blank" rel="noreferrer">
					Try {match.name} free for 7 days
				</a>
			</div>
			<div class="try-examples">
				{#each examples as example (example)}
					<button type="button" onclick={() => (task = example)}>{example}</button>
				{/each}
			</div>
		</div>

		<noscript>
			<ul class="template-list">
				{#each kilatTemplates as template (template.slug)}
					<li><strong>{template.name}.</strong> Day one: {template.dayOne}</li>
				{/each}
			</ul>
		</noscript>

		<p class="kilat-more" data-reveal>
			<a href="/projects/kilatbot" class="link-sweep">How KilatBot works, in the case study</a>
			<span aria-hidden="true">·</span>
			<a href="https://kilat.host" target="_blank" rel="noreferrer" class="link-sweep">
				kilat.host
			</a>
		</p>
	</div>

	<div class="kilat-field" data-field-host data-parallax style="--depth: 10%">
		<GoldenField count={2200} mark {progress}>
			<svg viewBox="0 0 100 100" class="mark-fallback">
				<path d="M52.19 5.55L33.69 54.00L54.69 54.00L39.68 93.29A44.5 44.5 0 0 1 52.19 5.55Z" />
				<path d="M47.81 94.45L66.31 46.00L45.31 46.00L60.32 6.71A44.5 44.5 0 0 1 47.81 94.45Z" />
			</svg>
		</GoldenField>
	</div>
</section>

<style>
	.kilat {
		display: grid;
		gap: var(--space-xl);
		margin-top: var(--section-gap);
		padding: var(--section-gap) var(--margin);
		background: var(--surface);
	}
	.kilat-copy {
		display: grid;
		align-content: start;
		gap: var(--space-l);
	}
	.kilat h2 {
		font-size: var(--step-title);
		line-height: 1;
	}
	.kilat-lead {
		max-width: 36rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}

	.try {
		display: grid;
		gap: var(--space-m);
	}
	.try-label {
		color: var(--soft);
		font-size: var(--step-small);
		font-weight: 500;
	}
	.try-input {
		width: 100%;
		border: 0;
		background: transparent;
		caret-color: var(--signal);
		color: var(--foreground);
		font: inherit;
		font-size: clamp(1.75rem, 3.4vw, 3rem);
		font-weight: 600;
		letter-spacing: -0.035em;
		line-height: 1.1;
		outline: none;
		box-shadow: inset 0 -3px var(--signal);
		padding-bottom: 0.25rem;
	}
	.try-input:focus-visible {
		box-shadow: inset 0 -3px var(--foreground);
	}
	.try-answer {
		display: grid;
		justify-items: start;
		gap: var(--space-s);
		max-width: 34rem;
	}
	.try-template {
		color: var(--signal);
		font-size: var(--step-lead);
		font-weight: 600;
	}
	.try-examples {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}
	.try-examples button {
		min-height: 2.75rem;
		border-radius: 999px;
		padding: 0 1rem;
		background: var(--surface-2);
		color: var(--foreground);
		font-size: var(--step-small);
		cursor: pointer;
		transition:
			background-color var(--t-hover) ease,
			color var(--t-hover) ease,
			transform var(--t-press) var(--ease-out);
	}
	.try-examples button:active {
		transform: scale(0.97);
	}
	@media (hover: hover) {
		.try-examples button:hover {
			background: var(--foreground);
			color: var(--background);
		}
	}

	.template-list {
		display: grid;
		gap: var(--space-xs);
		list-style: none;
	}
	.kilat-more {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
		font-weight: 600;
	}

	.kilat-field {
		position: relative;
		min-height: 22rem;
		aspect-ratio: 1;
	}
	.mark-fallback {
		position: absolute;
		inset: 12%;
		fill: var(--signal);
	}

	@media (min-width: 1024px) {
		.kilat {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
			align-items: center;
		}
	}
</style>
