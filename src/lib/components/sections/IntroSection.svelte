<section class="intro" aria-label="What I do">
	<p class="statement" data-reveal>
		Most of my work starts with someone copying the same thing twice. I find it and hand it to
		software.
	</p>

	<dl class="numbers">
		<div data-reveal style="--i: 1">
			<dt>Lower cloud cost at FutureLab after an AWS rework</dt>
			<dd>50%</dd>
		</div>
		<div data-reveal style="--i: 2">
			<dt>More B2B conversions from AI session transcription</dt>
			<dd>30%</dd>
		</div>
	</dl>

	<figure class="band shutter drift">
		<img
			src="/images/atmosphere/rain-town.webp"
			alt="A clay-style 3D miniature of a small Indonesian street in afternoon rain, one window lit"
			width="1920"
			height="1081"
			loading="lazy"
			decoding="async"
		/>
		<figcaption>Bogor, the rain city, where I work from. A 3D illustration.</figcaption>
	</figure>
</section>

<style>
	.intro {
		display: grid;
		gap: var(--space-xl);
		padding: var(--section-gap) var(--margin) 0;
	}
	.statement {
		max-width: 30ch;
		font-size: clamp(1.5rem, 2.6vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.15;
	}
	.numbers {
		display: grid;
		gap: var(--space-l);
	}
	.numbers div {
		display: grid;
		gap: var(--space-xs);
	}
	.numbers dd {
		order: -1;
		color: var(--signal);
		font-size: var(--step-display);
		font-weight: 700;
		letter-spacing: -0.06em;
		line-height: 0.85;
		font-variant-numeric: tabular-nums;
	}
	.numbers dt {
		max-width: 22rem;
		font-size: var(--step-body);
	}

	.band {
		overflow: hidden;
		margin-inline: calc(var(--margin) * -1);
		background: var(--surface);
	}
	.band img {
		display: block;
		width: 100%;
		height: clamp(22rem, 62vw, 46rem);
		object-fit: cover;
	}
	.band figcaption {
		padding: var(--space-s) var(--margin) 0;
		color: var(--soft);
		font-size: var(--step-small);
	}

	@media (min-width: 900px) {
		.intro {
			grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
			align-items: end;
		}
		.statement {
			grid-column: 2;
		}
		.numbers {
			grid-column: 1 / -1;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.band {
			grid-column: 1 / -1;
		}
	}
</style>
