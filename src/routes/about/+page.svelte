<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import { personRef, WEBSITE_ID } from '#lib/seo.ts';
	import { upstream } from '#lib/data/upstream.ts';
	import type { OrgKey } from '#lib/data/orgs.ts';

	const history: { org: OrgKey; role: string; when: string; note: string }[] = [
		{
			org: 'futurelab',
			role: 'Senior Software Engineer',
			when: 'Feb 2023 – present',
			note: 'Own the cloud and deployment pipeline, keep the Rails platform running, and build AI agents that turn mentoring sessions into notes, reports and follow-ups.'
		},
		{
			org: 'kilatinovasi',
			role: 'Founder',
			when: '2026 – present',
			note: 'Building KilatBot, also known as KilatHost: AI agents for small business owners. An Indonesian PT Perseorangan based in Bogor.'
		},
		{
			org: 'toptal',
			role: 'Freelance Full Stack Developer',
			when: 'Oct 2025 – present',
			note: 'Working with global clients through the Toptal talent network.'
		},
		{
			org: 'turing',
			role: 'Freelance Full Stack Developer',
			when: '2023 – present',
			note: 'Delivering full-stack solutions for international clients through the Turing network.'
		},
		{
			org: 'automa8e',
			role: 'React Developer',
			when: 'Jul 2022 – Feb 2025',
			note: 'Built the main application interface for a Singapore-based company.'
		},
		{
			org: 'embreo',
			role: 'Full Stack Developer',
			when: 'Jun 2022 – Feb 2023',
			note: 'Turned client requirements into web applications and managed the testing and release environment.'
		}
	];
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
		mainEntity: personRef,
		isPartOf: { '@id': WEBSITE_ID },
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

<div class="about-top">
	<section class="mast">
		<p class="mono">About</p>
		<h1>Azmi Muwahid<span class="period">.</span></h1>
		<p class="deck">
			I’m an AI engineer and automation consultant in Bogor, Indonesia. I build AI agents at
			FutureLab and founded KilatBot.
		</p>
	</section>

	<figure class="portrait">
		<img
			src="/assets/profile.webp"
			alt="Azmi Muwahid outside the Amazon Spheres in Seattle"
			width="819"
			height="1024"
			fetchpriority="high"
		/>
		<figcaption class="mono">Seattle, Washington</figcaption>
	</figure>
</div>

<section class="editorial">
	<h2 id="today">Today</h2>
	<div>
		<p>
			I’m a Senior Software Engineer at <OrgLink org="futurelab" label="FutureLab.my" /> (February 2023–present)
			and founder of <OrgLink org="kilatbot" />. I founded KilatBot in 2026 and lead its development
			through PT Kilat Inovasi Cerdas, an Indonesian PT Perseorangan based in Bogor.
		</p>
		<p>
			FutureLab is a corporate mentoring and coaching platform in Kuala Lumpur. HR and L&D teams use
			it to design programmes, match mentors and mentees, run sessions and measure outcomes, from
			one cohort to a whole organisation. I own its cloud and deployment pipeline, keep the Rails
			platform running, and build the AI that turns mentoring sessions into notes, reports and
			follow-ups.
		</p>
		<p>
			KilatBot gives businesses AI agents they shape to their own work, with memory, schedules, a
			browser and computer of their own, and approval over anything risky. The
			<a class="inline" href="/projects/kilatbot">KilatBot case study</a> has the full picture.
		</p>
		<p>
			I also build <OrgLink org="aiclipper" />, which turns a long recording into ranked, captioned
			short clips, from the web app or from an AI agent over MCP. See the
			<a class="inline" href="/projects/ai-clipper-video">AIClipper case study</a>.
		</p>
	</div>
</section>

<section class="editorial">
	<h2>How I work</h2>
	<div>
		<p>
			I start by following one task through the team: how work gets done today, where time or money
			is lost, and what people need. Sometimes AI helps. Sometimes connecting existing tools or
			simplifying a process is the better answer.
		</p>
		<p>
			Before building, we agree on what to measure: time spent per task, cost per order, fewer
			missed follow-ups, or faster customer responses. Then we test a focused improvement with the
			people who will use it before expanding it. You get one partner from the first conversation
			through building, testing and rollout. See <a class="inline" href="/services">
				consulting examples and deliverables
			</a>.
		</p>
	</div>
</section>

<section class="editorial">
	<h2>Before software</h2>
	<p>
		I studied fisheries at <OrgLink org="ipb" /> (2012–2018), then Permaculture and Natural Building at
		Rak Tamachat Permaculture Institute (July 2017–September 2018). Thinking about how one change affects
		a whole ecosystem still shapes how I approach software: people, processes and consequences together.
	</p>
</section>

<section class="editorial">
	<h2>Experience</h2>
	<ol class="history">
		{#each history as item (item.org)}
			<li>
				<p class="history-head">
					<span><OrgLink org={item.org} /> · {item.role}</span>
					<span class="mono">{item.when}</span>
				</p>
				<p class="history-note">{item.note}</p>
			</li>
		{/each}
		<li>
			<p class="history-head">
				<span>Revogamers · Co-Founder</span><span class="mono">Jan 2011 – Jan 2017</span>
			</p>
			<p class="history-note">
				Managed a community gaming platform with over 1,000 concurrent users.
			</p>
		</li>
	</ol>
</section>

<section class="editorial">
	<h2 id="open-source">Open source</h2>
	<div>
		<p>
			I build open-source tools in Ruby, Go and TypeScript:
			<a class="inline" href="/projects/forge-suite">Forge</a>, a set of self-hosted team tools
			rebuilt for AI agents;
			<a class="inline" href="/projects/kilat-artifact">Kilat Artifact</a>;
			<a class="inline" href="/projects/pocketbase-ruby">pocketbase-ruby</a>;
			<a class="inline" href="/projects/indonesian-qris-gems">Indonesian QRIS gems</a>; and the
			Rails libraries in the <a class="inline" href="/projects">work archive</a>.
		</p>
		<p>
			My merged pull requests include changes to
			{#each upstream as project, index (project.href)}<a
					class="inline"
					href={project.href}
					target="_blank"
					rel="noreferrer"
				>
					{project.name}
				</a>{index < upstream.length - 2
					? ', '
					: index === upstream.length - 2
						? ' and '
						: '.'}{/each}
			Find my packages on
			<a class="inline" href="https://rubygems.org/profiles/azmimuwahid" rel="me">RubyGems</a>
			and my code on
			<a class="inline" href="https://github.com/azmi2409" target="_blank" rel="noreferrer me">
				GitHub
			</a>.
		</p>
	</div>
</section>

<section class="editorial">
	<h2>Where</h2>
	<p>
		Based in Bogor near Jakarta, Indonesia, with 6+ years of remote work for companies in Malaysia,
		Singapore and beyond.
	</p>
</section>

<div class="endcap"><a href="/contact">Tell me what you want to improve</a></div>

<style>
	.portrait {
		max-width: 30rem;
		margin-bottom: 1rem;
	}
	.portrait img {
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		border: 1px solid var(--rule);
	}
	.portrait figcaption {
		margin-top: 0.6rem;
		color: var(--ink-soft);
	}
	.history {
		display: grid;
		gap: 1.3rem;
	}
	.history-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.25rem 1rem;
		font-weight: 500;
	}
	.history-head .mono {
		color: var(--ink-soft);
	}
	.history-note {
		margin-top: 0.3rem;
		color: var(--ink-soft);
		font-size: 0.95em;
	}
	.about-top {
		display: grid;
		gap: 0 3rem;
		padding-bottom: 2rem;
	}
	@media (min-width: 960px) {
		.about-top {
			grid-template-columns: 1.6fr 1fr;
			align-items: end;
		}
		.portrait {
			max-width: none;
			margin: var(--page-top) 0 2.2rem;
		}
		.portrait img {
			max-height: calc(100svh - 12rem);
		}
	}
</style>
