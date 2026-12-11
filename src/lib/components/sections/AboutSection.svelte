<script lang="ts">
	const facts = [
		{ label: 'Based in', value: 'Bogor, Indonesia · GMT+7' },
		{ label: 'Remote since', value: '2019, 6+ years' },
		{ label: 'Studied', value: 'IPB University, fisheries' }
	];
	const record = [
		{ name: 'FutureLab.my, Senior Software Engineer', years: '2023–' },
		{ name: 'PT Kilat Inovasi Cerdas, Founder', years: '2026–' },
		{ name: 'Toptal, Freelance Full Stack', years: '2025–' },
		{ name: 'Turing, Freelance Full Stack', years: '2023–' },
		{ name: 'Automa8e, React Developer', years: '2022–25' },
		{ name: 'Embreo, Full Stack Developer', years: '2022–23' }
	];
	const libraries = [
		{
			name: 'gopay-merchant-qris-gateway',
			url: 'https://github.com/azmi2409/gopay-merchant-qris-gateway'
		},
		{ name: 'rails-crypto-payment', url: 'https://github.com/azmi2409/rails-crypto-payment' },
		{ name: 'rails-ai-gateway', url: 'https://github.com/azmi2409/rails-ai-gateway' },
		{ name: 'rails-mailer-sandbox', url: 'https://github.com/azmi2409/rails-mailer-sandbox' },
		{ name: 'rails-shopee-qris', url: 'https://github.com/azmi2409/rails-shopee-qris' },
		{ name: 'pocketbase-ruby', url: 'https://github.com/azmi2409/pocketbase-ruby' }
	];
</script>

<section id="about" class="about" aria-labelledby="about-heading">
	<h2 id="about-heading" class="sr-only">About Azmi</h2>

	<figure class="portrait shutter" data-parallax style="--depth: 6%">
		<img
			src="/assets/profile.webp"
			alt="Azmi Muwahid outside the Amazon Spheres in Seattle"
			width="819"
			height="1024"
			loading="lazy"
			decoding="async"
		/>
	</figure>

	<div class="about-text">
		<p class="about-lead" data-reveal>
			I studied fisheries before software, and it stuck: look at the whole system before you change
			one part of it. In a business that means the people, the process, the budget and the customer,
			then the tool.
		</p>

		<dl class="facts">
			{#each facts as fact, index (fact.label)}
				<div data-reveal style="--i: {index}">
					<dt>{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
		</dl>

		<div class="record">
			<div data-reveal>
				<h3>Where I work and have worked</h3>
				<ul>
					{#each record as item (item.name)}
						<li><span>{item.name}</span><span class="years">{item.years}</span></li>
					{/each}
				</ul>
			</div>
			<div data-reveal style="--i: 1">
				<h3>Open-source libraries I maintain</h3>
				<ul>
					{#each libraries as lib (lib.name)}
						<li>
							<a href={lib.url} target="_blank" rel="noreferrer" class="link-sweep">{lib.name}</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<a href="/about" class="button-secondary magnetic" data-reveal>More about me</a>
	</div>
</section>

<style>
	.about {
		display: grid;
		gap: var(--space-xl);
		padding: var(--section-gap) var(--margin) 0;
	}
	.portrait {
		overflow: hidden;
		max-width: 26rem;
		background: var(--surface);
	}
	.portrait img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
	}
	.about-text {
		display: grid;
		align-content: start;
		gap: var(--space-xl);
	}
	.about-lead {
		max-width: 38rem;
		font-size: var(--step-lead);
		line-height: 1.4;
	}
	.facts {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
		gap: var(--space-m);
	}
	.facts dt {
		color: var(--soft);
		font-size: var(--step-small);
	}
	.facts dd {
		margin-top: 0.2rem;
		font-weight: 500;
	}
	.record {
		display: grid;
		gap: var(--space-l);
	}
	.record h3 {
		margin-bottom: var(--space-s);
		font-size: var(--step-body);
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.record ul {
		display: grid;
		gap: 0.55rem;
		list-style: none;
	}
	.record li {
		display: flex;
		justify-content: space-between;
		gap: var(--space-m);
	}
	.years {
		color: var(--soft);
		font-variant-numeric: tabular-nums;
	}
	.about-text > :global(.button-secondary) {
		justify-self: start;
	}

	@media (min-width: 900px) {
		.about {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
			align-items: start;
		}
		.portrait {
			position: sticky;
			top: 6rem;
		}
		.record {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: var(--space-xl);
		}
	}
</style>
