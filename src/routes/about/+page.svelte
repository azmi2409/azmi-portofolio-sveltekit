<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
</script>

<svelte:head>
	<title>About Azmi Muwahid — AI & Automation Consultant</title>
	<meta
		name="description"
		content="Azmi Muwahid is a Senior Software Engineer at FutureLab (February 2023–present) and founder of KilatBot (KilatHost) through PT Kilat Inovasi Cerdas."
	/>
	<link rel="canonical" href="https://azmi.web.id/about" />
	<meta property="og:title" content="About Azmi Muwahid — AI & Automation Consultant" />
	<meta
		property="og:description"
		content="Senior Software Engineer at FutureLab and founder of KilatBot, AI agents for small business owners."
	/>
	<meta property="og:url" content="https://azmi.web.id/about" />
	<meta property="og:type" content="profile" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="About Azmi Muwahid — AI & Automation Consultant" />
	<meta
		name="twitter:description"
		content="Senior Software Engineer at FutureLab and founder of KilatBot, AI agents for small business owners."
	/>

	<!-- JSON-LD: ProfilePage + BreadcrumbList -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		name: 'About Azmi Muwahid',
		url: 'https://azmi.web.id/about',
		description:
			'Senior Software Engineer at FutureLab.my (February 2023–present) and founder of KilatBot, which he leads through PT Kilat Inovasi Cerdas.',
		mainEntity: { '@id': 'https://azmi.web.id/#person' },
		breadcrumb: {
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://azmi.web.id' },
				{ '@type': 'ListItem', position: 2, name: 'About', item: 'https://azmi.web.id/about' }
			]
		}
	})}<\/script>`}
</svelte:head>

<ShareImage />

<section class="about-page">
	<header class="about-hero">
		<h1 class="lines">
			<span class="line"><span data-line style="--i: 0">Technology should make</span></span>
			<span class="line"><span data-line style="--i: 1">your work easier.</span></span>
		</h1>
		<figure class="about-photo">
			<img
				src="/assets/profile.webp"
				alt="Azmi Muwahid outside the Amazon Spheres in Seattle"
				width="819"
				height="1024"
				fetchpriority="high"
			/>
			<figcaption>Seattle, Washington.</figcaption>
		</figure>
	</header>

	<div class="about-body">
		<p class="lead">
			I help businesses apply AI and software where it makes a practical difference: less manual
			admin, clearer customer journeys, and better control over day-to-day costs.
		</p>
		<p>
			I am a Senior Software Engineer at
			<a href="https://futurelab.my" target="_blank" rel="noreferrer" class="link-sweep">
				FutureLab
			</a>
			(February 2023–present) and founder of
			<a href="https://kilat.host" target="_blank" rel="noreferrer" class="link-sweep">KilatBot</a>.
			I founded KilatBot in 2026 and lead its development through PT Kilat Inovasi Cerdas, an
			Indonesian PT Perseorangan based in Bogor. KilatBot (also at
			<a href="https://kilatbot.com" target="_blank" rel="noreferrer" class="link-sweep">
				kilatbot.com
			</a>) gives businesses AI agents they shape to their own work, with memory, schedules, a
			browser and computer of their own, and approval over anything risky. I wrote the
			<a href="/projects/kilatbot" class="link-sweep">KilatBot case study</a> for the full picture.
		</p>
		<p>
			My background is in senior software engineering. That means I can help you choose what to
			improve and do the hands-on work to make it happen. You get one partner from the first
			conversation through building, testing, and putting the solution to use.
		</p>

		<h2>Start with your business, not a tool.</h2>
		<p>
			We look at how work gets done today, where time or money is lost, and what your team needs.
			Sometimes AI helps. Sometimes connecting existing tools or simplifying a process is the better
			answer.
		</p>
		<h2>Make progress you can see.</h2>
		<p>
			Before building, we agree on a starting point and what to measure: time spent per task, cost
			per order, fewer missed follow-ups, or faster customer responses. Then we test a focused
			improvement before expanding it.
		</p>
		<p>
			Before software, I studied fisheries. Understanding how changes affect a whole ecosystem
			shaped how I work today: consider people, processes, and consequences together.
		</p>
		<p>
			Based in Jakarta, Indonesia, I have 6+ years of remote experience working with companies in
			Malaysia, Singapore, and beyond.
		</p>

		<h2>Experience behind the advice</h2>
		<ul class="logos" aria-label="Companies I work or have worked with">
			<li>
				<a href="https://futurelab.my" target="_blank" rel="noreferrer">
					<img src="/assets/futurelab-logo.webp" alt="FutureLab" width="600" height="168" />
				</a>
			</li>
			<li>
				<a href="https://www.toptal.com" target="_blank" rel="noreferrer">
					<img src="/assets/toptal-logo.webp" alt="Toptal" width="600" height="168" />
				</a>
			</li>
			<li>
				<a href="https://www.turing.com" target="_blank" rel="noreferrer">
					<img src="/assets/turing-logo.webp" alt="Turing" width="360" height="140" />
				</a>
			</li>
			<li>
				<a href="https://automa8e.com/sg" target="_blank" rel="noreferrer">
					<img src="/assets/automa8e-wordmark.webp" alt="Automa8e" width="600" height="168" />
				</a>
			</li>
		</ul>
		<ul class="history">
			<li>
				<strong>FutureLab.my · Senior Software Engineer</strong>
				<span>February 2023–present.</span> Own the cloud and deployment pipeline, keep the platform codebase
				running smoothly, and build AI agents that improve how mentoring sessions are captured, reported,
				and turned into actionable insights.
			</li>
			<li>
				<strong>PT Kilat Inovasi Cerdas · Founder</strong>
				<span>2026–present.</span> Building KilatBot, also known as KilatHost: AI agents for small business
				owners. The company is an Indonesian PT Perseorangan based in Bogor.
			</li>
			<li>
				<strong>Toptal · Freelance Full Stack Developer</strong>
				<span>October 2025–present.</span> Working with global clients through the Toptal talent network.
			</li>
			<li>
				<strong>Turing · Freelance Full Stack Developer</strong>
				<span>2023–present.</span> Delivering full-stack solutions for international clients through the
				Turing network.
			</li>
			<li>
				<strong>Automa8e · React Developer</strong>
				<span>July 2022–February 2025.</span> Built the main application interface for a Singapore-based
				company.
			</li>
			<li>
				<strong>Embreo · Full Stack Developer</strong>
				<span>June 2022–February 2023.</span> Turned client requirements into web applications and managed
				the testing and release environment.
			</li>
			<li>
				<strong>Revogamers · Co-Founder</strong>
				<span>January 2011–January 2017.</span> Managed a community gaming platform with over 1,000 concurrent
				users.
			</li>
		</ul>

		<h2>Education & perspective</h2>
		<p>
			Studied at Institut Pertanian Bogor (IPB), 2012–2018, and studied Permaculture and Natural
			Building at Rak Tamachat Permaculture Institute, July 2017–September 2018. My background
			connects technology with the practical question of how people and resources work together.
		</p>
		<a href="/contact" class="button-primary">Tell me what you want to improve</a>
	</div>
</section>

<style>
	.about-page {
		display: grid;
		gap: var(--space-2xl);
		padding: var(--page-top) var(--margin) var(--section-gap);
	}
	.about-hero {
		display: grid;
		gap: var(--space-xl);
	}
	.about-hero h1 {
		font-size: clamp(2.75rem, 6.4vw, 6.5rem);
		font-weight: 700;
		letter-spacing: -0.05em;
		line-height: 0.95;
	}
	.about-photo {
		max-width: 28rem;
		background: var(--surface);
	}
	.about-photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
	}
	.about-photo figcaption {
		margin-top: var(--space-xs);
		color: var(--soft);
		font-size: var(--step-small);
	}
	.about-body {
		display: grid;
		justify-items: start;
		gap: var(--space-m);
		max-width: 44rem;
		font-size: 1.125rem;
		line-height: 1.6;
	}
	.lead {
		font-size: var(--step-lead);
		line-height: 1.4;
	}
	.about-body h2 {
		margin-top: var(--space-l);
		font-size: clamp(1.75rem, 2.8vw, 2.5rem);
		line-height: 1.1;
	}
	.logos {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-xs);
		width: 100%;
		list-style: none;
	}
	.logos a {
		display: flex;
		min-height: 6rem;
		align-items: center;
		justify-content: center;
		padding: var(--space-m);
		background: #ffffff;
		transition:
			transform var(--t-press) var(--ease-out),
			box-shadow var(--t-hover) ease;
	}
	@media (hover: hover) {
		.logos a:hover {
			box-shadow: inset 0 0 0 2px var(--signal);
		}
		.logos a:hover img {
			transform: scale(1.05);
		}
	}
	.logos a:active {
		transform: scale(0.98);
	}
	.logos img {
		transition: transform var(--t-hover) var(--ease-out);
		max-height: 2.5rem;
		width: auto;
		max-width: 100%;
	}
	.history {
		display: grid;
		gap: var(--space-m);
		list-style: none;
	}
	.history strong {
		display: block;
		font-weight: 650;
	}
	.history span {
		color: var(--soft);
	}
	.about-body > :global(.button-primary) {
		margin-top: var(--space-l);
	}

	@media (min-width: 640px) {
		.logos {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
	@media (min-width: 1024px) {
		.about-page {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			align-items: start;
		}
		.about-hero {
			position: sticky;
			top: 6rem;
		}
		/* Keep the whole 4:5 photo and its caption inside the first screen. */
		.about-photo {
			width: min(100%, 28rem, calc((100svh - 26rem) * 0.8));
		}
	}
</style>
