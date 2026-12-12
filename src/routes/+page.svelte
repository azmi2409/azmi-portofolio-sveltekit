<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import DotWave from '#lib/components/DotWave.svelte';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import { upstream } from '#lib/data/upstream.ts';

	let { data } = $props();

	const ossLibraries = [
		{ name: 'Forge', url: '/projects/forge-suite' },
		{ name: 'Kilat Artifact', url: '/projects/kilat-artifact' },
		{ name: 'pocketbase-ruby', url: '/projects/pocketbase-ruby' },
		{ name: 'rails-ai-gateway', url: '/projects/rails-ai-gateway' },
		{ name: 'rails-mailer-sandbox', url: '/projects/rails-mailer-sandbox' },
		{ name: 'QRIS gems', url: '/projects/indonesian-qris-gems' }
	];
</script>

<svelte:head>
	<title>Azmi Muwahid — AI & Automation Consultant in Jakarta</title>
	<meta
		name="description"
		content="AI and automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot, AI agents that take busywork off small business owners."
	/>
	<link rel="canonical" href="https://azmi.web.id" />
	<meta property="og:title" content="Azmi Muwahid — AI & Automation Consultant in Jakarta" />
	<meta
		property="og:description"
		content="AI and automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot (kilat.host), AI agents for small business owners."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://azmi.web.id" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Azmi Muwahid — AI & Automation Consultant in Jakarta" />
	<meta
		name="twitter:description"
		content="AI and automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot (kilat.host), AI agents for small business owners."
	/>
</svelte:head>

<ShareImage />

<h1 class="hero-name">
	Azmi <em>Muwahid</em><span class="period">.</span>
	<span class="sr-only"> AI & automation consultant in Jakarta</span>
</h1>
<div class="intro">
	<p>
		I build AI tools that give small teams more time for their work. Senior Software Engineer at
		<OrgLink org="futurelab" />, founder of <OrgLink org="kilatbot" />.
	</p>
	<span class="mono">AI & automation consultant<br />Jakarta · Bogor, Indonesia</span>
</div>

<section id="work" aria-labelledby="work-heading">
	<div class="sectionhead mono">
		<h2 id="work-heading" class="mono">Selected work</h2>
		<span>AI / Infrastructure</span>
	</div>

	<article class="feature">
		<DotWave class="feature-field" />
		<div class="feature-copy">
			<span class="mono">AI agents for small teams</span>
			<h3>
				<svg class="mark" viewBox="0 0 100 100" aria-hidden="true">
					<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
						d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
					/>
				</svg>KilatBot
			</h3>
			<p>From a quick voice note to a brief your team can use.</p>
			<p class="feature-links">
				<a class="textbtn" href="/projects/kilatbot">Read the case study</a>
				<a class="textbtn" href="https://kilat.host" target="_blank" rel="noreferrer">kilat.host</a>
			</p>
		</div>
		<figure class="chat">
			<figcaption class="panelhead">
				<strong>
					<svg class="bolt" viewBox="0 0 100 100" aria-hidden="true">
						<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
							d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
						/>
					</svg>KilatBot
				</strong>
				<span class="mono">Owner chat</span>
			</figcaption>
			<img
				class="chat-light"
				src="/images/projects/kilatbot-chat-light.webp"
				alt="A KilatBot chat: the owner asks a question and the agent answers."
				width="910"
				height="800"
				loading="lazy"
				decoding="async"
			/>
			<img
				class="chat-dark"
				src="/images/projects/kilatbot-chat-dark.webp"
				alt="A KilatBot chat: the owner asks a question and the agent answers."
				width="910"
				height="800"
				loading="lazy"
				decoding="async"
			/>
		</figure>
	</article>

	<article class="feature clipper">
		<DotWave class="feature-field" />
		<div class="feature-copy">
			<span class="mono">AI video clipping · MCP</span>
			<h3>
				<img
					class="mark"
					src="/assets/marks/aiclipper.webp"
					alt=""
					width="64"
					height="64"
				/>AIClipper
			</h3>
			<p>One long recording in. Ranked, captioned Shorts, Reels and TikToks out.</p>
			<p class="feature-links">
				<a class="textbtn" href="/projects/ai-clipper-video">Read the case study</a>
				<a class="textbtn" href="https://aiclipper.video" target="_blank" rel="noreferrer">
					aiclipper.video
				</a>
			</p>
		</div>
		<figure class="shot">
			<img
				src="/images/projects/aiclipper-studio.webp"
				alt="AIClipper.video clip studio: a finished project with three ranked clips scored 94, 91 and 88, beside a vertical preview."
				width="1160"
				height="530"
				loading="lazy"
				decoding="async"
			/>
			<figcaption class="mono">7 layouts · AI moment scoring · agent-ready via MCP</figcaption>
		</figure>
	</article>

	<article class="future">
		<div>
			<span class="mono">FutureLab / AWS</span>
			<h3>Cloud costs</h3>
			<a class="textbtn" href="/about#today">More on FutureLab</a>
		</div>
		<div>
			<p class="figure">−50%</p>
			<span class="mono">Cloud costs after AWS optimization</span>
		</div>
	</article>

	<article class="future">
		<div>
			<span class="mono">FutureLab / AI transcription</span>
			<h3>B2B conversions</h3>
			<a class="textbtn" href="/about#today">More on FutureLab</a>
		</div>
		<div>
			<p class="figure">+30%</p>
			<span class="mono">After AI session summaries shipped</span>
		</div>
	</article>

	<a class="archive-cta" href="/projects">
		Explore the work archive <span class="mono">{data.projectCount} projects</span>
	</a>
</section>

<section id="about" class="about" aria-labelledby="about-heading">
	<h2 id="about-heading">About Azmi</h2>
	<p>
		I’m a software engineer based in Bogor. At <OrgLink org="futurelab" />, I work on cloud
		infrastructure and mentoring workflows. With <OrgLink org="kilatbot" />, I’m exploring what a
		small team can hand over to an AI agent. I also take freelance work through
		<OrgLink org="toptal" /> and <OrgLink org="turing" />, and earlier built the main app interface
		at <OrgLink org="automa8e" />.
	</p>
	<p class="oss">
		In my spare time I build open-source tools:
		{#each ossLibraries as lib, index (lib.url)}<a href={lib.url} class="inline">
				{lib.name}
			</a>{index < ossLibraries.length - 1 ? ', ' : '.'}
		{/each}
	</p>
	<p class="oss upstream">
		Upstream fixes to
		{#each upstream as project, index (project.href)}<a
				href={project.href}
				target="_blank"
				rel="noreferrer"
				class="inline"
			>
				{project.name}
			</a>{index < upstream.length - 1 ? ' · ' : ''}{/each}.
		<a class="inline" href="/about#open-source">More</a>
	</p>
	<a class="textbtn" href="/about">More about Azmi</a>
</section>

<a class="archive-cta talk" href="/contact">
	What is taking your team more time or money than it should? <span class="mono">Let’s talk</span>
</a>

<style>
	.hero-name {
		margin: clamp(1.5rem, 3vw, 2.2rem) 0 1.5rem;
		font: 400 clamp(4rem, 12.9vw, 14rem) / 0.99 var(--font-serif);
		letter-spacing: -0.05em;
	}
	.hero-name em {
		font-style: italic;
	}

	.intro {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 2.4rem;
	}
	.intro p {
		max-width: 31rem;
		font-size: clamp(1.2rem, 1.75vw, 1.75rem);
		letter-spacing: -0.035em;
		line-height: 1.22;
	}
	.intro .mono {
		text-align: right;
	}
	.sectionhead h2 {
		margin: 0;
	}

	.feature {
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template-columns: 1fr 1.05fr;
		align-items: center;
		gap: 5%;
		min-height: 22rem;
		padding: clamp(1.5rem, 3.4vw, 3.5rem) clamp(1.6rem, 4.5vw, 5rem);
		overflow: hidden;
		background: var(--blue-fill);
		color: var(--blue-ink);
	}
	.feature :global(.feature-field) {
		color: var(--blue-soft);
	}
	.feature-copy h3 {
		display: flex;
		align-items: center;
		gap: 0.16em;
		margin: 0.9rem 0;
		font: 500 clamp(3.4rem, 6.6vw, 6.8rem) / 1 var(--font-sans);
		letter-spacing: -0.075em;
	}
	.feature-copy .mark {
		flex: none;
		width: 0.78em;
		height: 0.78em;
	}
	.feature-copy svg.mark {
		fill: currentColor;
	}
	.feature-copy img.mark {
		border-radius: 0.18em;
	}
	.feature-copy p {
		max-width: 28ch;
		font-size: 1.2rem;
		line-height: 1.3;
	}
	.feature-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
	}

	/* AIClipper: ink slab (blue is KilatBot's), product screenshot on the right. */
	.feature.clipper {
		margin-top: 0.75rem;
		grid-template-columns: 0.85fr 1.25fr;
		background: var(--ink);
		color: var(--paper);
	}
	.clipper :global(.feature-field) {
		color: #8b78ec;
	}
	.clipper .textbtn:hover {
		color: #c7f58b;
	}
	.shot {
		justify-self: end;
		width: 100%;
		max-width: 40rem;
		rotate: 1deg;
		transition: rotate 500ms var(--ease-out);
	}
	.shot img {
		width: 100%;
		border: 1px solid color-mix(in srgb, var(--paper) 25%, transparent);
		box-shadow: -8px 10px 0 #6951d7;
		transition:
			translate 500ms var(--ease-out),
			box-shadow 500ms var(--ease-out);
	}
	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.clipper:hover .shot {
			rotate: 0deg;
		}
		.clipper:hover .shot img {
			translate: 4px -6px;
			box-shadow: -14px 16px 0 #6951d7;
		}
	}
	.shot figcaption {
		margin-top: 1rem;
		opacity: 0.7;
	}

	.chat {
		justify-self: end;
		width: 100%;
		max-width: 30rem;
		margin: 0;
		background: #f7f8f2;
		color: #1b211f;
		box-shadow: 8px 10px 0 var(--blue-deep);
		rotate: -1deg;
		overflow: hidden;
	}
	.panelhead {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1.25rem;
		border-bottom: 1px solid #cccec3;
	}
	.panelhead strong {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.bolt {
		width: 1.5rem;
		height: 1.5rem;
		fill: currentColor;
	}
	.chat img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: center 30%;
	}
	.chat .chat-dark {
		display: none;
	}
	:global(.dark) .chat {
		background: #0a0a0a;
		color: #ededed;
	}
	:global(.dark) .panelhead {
		border-color: #2a2a2a;
	}
	:global(.dark) .chat .chat-light {
		display: none;
	}
	:global(.dark) .chat .chat-dark {
		display: block;
	}

	.future {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		padding: 1.6rem 0;
		border-bottom: 1px solid var(--rule);
	}
	.future h3,
	.about h2 {
		margin-top: 0.4rem;
		font: 400 clamp(2rem, 4vw, 3.75rem) / 1.1 var(--font-serif);
		letter-spacing: -0.05em;
	}
	.future .textbtn {
		margin-top: 0.6rem;
	}
	.figure {
		font: italic 400 clamp(4rem, 9vw, 9rem) / 1 var(--font-serif);
		letter-spacing: -0.07em;
	}

	.archive-cta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.4rem 0;
		border-bottom: 1px solid var(--rule);
		font-size: 1.25rem;
		transition: color 160ms ease;
	}
	.archive-cta:hover {
		color: var(--blue);
	}

	.about {
		max-width: 40rem;
		padding: 4.25rem 0;
	}
	.about > p {
		margin-top: 1.1rem;
		font-size: 1.3rem;
	}
	.about .oss {
		color: var(--ink-soft);
		font-size: 1rem;
		line-height: 1.6;
	}

	.talk {
		border-top: 1px solid var(--rule);
		border-bottom: 0;
		font: 400 clamp(1.5rem, 2.6vw, 2.4rem) / 1.15 var(--font-serif);
		letter-spacing: -0.04em;
	}
	.talk .mono {
		flex: none;
		color: var(--blue);
	}

	@media (max-width: 720px) {
		.hero-name {
			margin: 2rem 0 1.1rem;
			font-size: 13.7vw;
		}
		.intro {
			flex-direction: column;
			align-items: start;
			gap: 0.6rem;
			padding-bottom: 1.6rem;
		}
		.intro .mono {
			text-align: left;
		}
		.feature {
			grid-template-columns: 1fr;
			gap: 1.6rem;
			padding: 1.5rem;
		}
		.feature-copy h3 {
			margin: 0.45rem 0;
		}
		.chat,
		.shot {
			rotate: none;
		}
		.shot {
			padding: 0;
		}
		.feature.clipper {
			grid-template-columns: 1fr;
		}
		.future {
			gap: 1.1rem;
		}
		.about {
			padding: 2.6rem 0;
		}
	}
</style>
