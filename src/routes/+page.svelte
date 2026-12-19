<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import DotWave from '#lib/components/DotWave.svelte';
	import HeroCenterpiece from '#lib/components/HeroCenterpiece.svelte';
	import HeroDots from '#lib/components/HeroDots.svelte';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { href } from '#lib/i18n.ts';

	let { data } = $props();

	const title = $derived(m.profile_home_title());
	const description = $derived(m.profile_home_description());
	const nameWords = [
		{ text: 'Azmi', italic: false },
		{ text: 'Muwahid', italic: true }
	];
	let nameEl: HTMLElement;
	function onNameMove(event: PointerEvent) {
		if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;
		for (const letter of nameEl.querySelectorAll<HTMLElement>('.l')) {
			const box = letter.getBoundingClientRect();
			const dx = event.clientX - (box.left + box.width / 2);
			const dy = event.clientY - (box.top + box.height / 2);
			const pull = Math.max(0, 1 - Math.hypot(dx, dy) / (box.height * 1.6));
			letter.style.setProperty('--pull', pull.toFixed(3));
			letter.style.setProperty('--dir', Math.sign(dx || 1).toString());
		}
	}
	function onNameLeave() {
		for (const letter of nameEl.querySelectorAll<HTMLElement>('.l'))
			letter.style.setProperty('--pull', '0');
	}

	const ossLibraries = $derived([
		{ name: 'Forge', url: '/projects/forge-suite' },
		{ name: 'Kilat Artifact', url: '/projects/kilat-artifact' },
		{ name: 'pocketbase-ruby', url: '/projects/pocketbase-ruby' },
		{ name: m.profile_home_qris_gems(), url: '/projects/indonesian-qris-gems' }
	]);

	// Condensed from "How I work" on /about.
	const steps = $derived([
		{
			title: m.profile_step_follow_title(),
			text: m.profile_step_follow_text()
		},
		{
			title: m.profile_step_measure_title(),
			text: m.profile_step_measure_text()
		},
		{
			title: m.profile_step_test_title(),
			text: m.profile_step_test_text()
		}
	]);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={`https://azmi.web.id${href('/')}`} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={`https://azmi.web.id${href('/')}`} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
</svelte:head>

<ShareImage />

<section class="hero" aria-labelledby="hero-name">
	<HeroDots class="hero-field" />
	<HeroCenterpiece class="hero-artifact" />
	<h1
		id="hero-name"
		class="hero-name"
		bind:this={nameEl}
		onpointermove={onNameMove}
		onpointerleave={onNameLeave}
	>
		<span class="sr-only">{m.profile_home_accessible_heading()}</span>
		<span class="name" aria-hidden="true">
			{#each nameWords as word, w (word.text)}{w ? ' ' : ''}<span
					class="word"
					class:italic={word.italic}
				>
					{#each word.text as letter, index (index)}<span class="l" data-letter={letter}
						></span>{/each}
				</span>{/each}<span class="l period" data-letter="."></span>
		</span>
	</h1>
	<div class="intro">
		<p>
			{m.profile_home_intro()}
			<OrgLink org="futurelab" />, {m.profile_founder_of()}
			<OrgLink org="kilatbot" />, {m.profile_builder_of()}
			<OrgLink org="aiclipper" label="AIClipper" />.
		</p>
		<span class="mono">
			<a class="inline" href={href('/services')}>{m.profile_home_consulting()}</a><br />Bogor,
			Indonesia
		</span>
	</div>
</section>

<section id="work" aria-labelledby="work-heading">
	<div class="sectionhead mono">
		<h2 id="work-heading" class="mono">{m.profile_selected_work()}</h2>
		<span>{m.profile_home_products()}</span>
	</div>

	<article class="feature">
		<DotWave class="feature-field" />
		<div class="feature-copy">
			<span class="mono">{m.profile_home_small_teams()}</span>
			<h3>
				<svg class="mark" viewBox="0 0 100 100" aria-hidden="true">
					<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
						d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
					/>
				</svg>KilatBot
			</h3>
			<p>{m.profile_home_kilatbot_summary()}</p>
			<p class="feature-links">
				<a class="textbtn" href={href('/projects/kilatbot')}>{m.profile_read_case_study()}</a>
				<a class="textbtn" href="https://kilat.host" target="_blank" rel="noreferrer">kilat.host</a>
			</p>
		</div>
		<figure class="chat">
			<figcaption class="panelhead">
				<svg class="bolt" viewBox="0 0 100 100" aria-hidden="true">
					<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
						d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
					/>
				</svg>
				<span class="mono">{m.profile_home_owner_chat()}</span>
			</figcaption>
			<img
				class="chat-light"
				src="/images/projects/kilatbot-chat-light.webp"
				alt={m.profile_home_chat_alt()}
				width="910"
				height="800"
				loading="lazy"
				decoding="async"
			/>
			<img
				class="chat-dark"
				src="/images/projects/kilatbot-chat-dark.webp"
				alt={m.profile_home_chat_alt()}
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
			<span class="mono">{m.profile_home_video_clipping()}</span>
			<h3>
				<img
					class="mark"
					src="/assets/marks/aiclipper.webp"
					alt=""
					width="64"
					height="64"
				/>AIClipper
			</h3>
			<p>{m.profile_home_clipper_summary()}</p>
			<p class="feature-links">
				<a class="textbtn" href={href('/projects/ai-clipper-video')}>
					{m.profile_read_case_study()}
				</a>
				<a class="textbtn" href="https://aiclipper.video" target="_blank" rel="noreferrer">
					aiclipper.video
				</a>
			</p>
		</div>
		<figure class="shot">
			<img
				src="/images/projects/aiclipper-studio.webp"
				alt={m.profile_home_clipper_alt()}
				width="1160"
				height="530"
				loading="lazy"
				decoding="async"
			/>
			<figcaption class="mono">{m.profile_home_clipper_caption()}</figcaption>
		</figure>
	</article>

	<article class="future">
		<div>
			<span class="mono">{m.profile_home_futurelab_role()}</span>
			<h3>{m.profile_home_futurelab_heading()}</h3>
			<a class="textbtn" href={href('/about#today')}>{m.profile_home_futurelab_more()}</a>
		</div>
		<dl class="figures">
			<div>
				<dt class="mono">{m.profile_home_cloud_infrastructure()}</dt>
				<dd class="figure">AWS</dd>
			</div>
			<div>
				<dt class="mono">{m.profile_home_mentoring_summaries()}</dt>
				<dd class="figure">{m.profile_home_ai_agents()}</dd>
			</div>
		</dl>
	</article>

	<a class="archive-cta" href={href('/projects')}>
		{m.profile_home_explore_archive()}
		<span class="mono">{m.profile_project_count({ count: data.projectCount })}</span>
	</a>
</section>

<section id="approach" class="approach" aria-labelledby="approach-heading">
	<div class="sectionhead mono">
		<h2 id="approach-heading" class="mono">{m.profile_home_approach_heading()}</h2>
		<span>{m.profile_home_remote_experience()}</span>
	</div>
	<ol>
		{#each steps as step, index (step.title)}
			<li>
				<span class="mono">0{index + 1}</span>
				<h3>{step.title}</h3>
				<p>{step.text}</p>
			</li>
		{/each}
	</ol>
</section>

<section id="about" class="about" aria-labelledby="about-heading">
	<h2 id="about-heading">{m.profile_home_about_heading()}</h2>
	<p>
		{m.profile_home_about_intro()}
		<OrgLink org="toptal" />
		{m.profile_and()}
		<OrgLink org="turing" />, {m.profile_home_about_previous()}
		<OrgLink org="automa8e" />.
	</p>
	<p class="oss">
		{m.profile_open_source_label()}
		{#each ossLibraries as lib, index (lib.url)}<a href={href(lib.url)} class="inline">
				{lib.name}
			</a>{index < ossLibraries.length - 1 ? ', ' : ''}{/each}. {m.profile_see()}
		<a class="inline" href={href('/about#open-source')}>{m.profile_home_merged_prs()}</a>.
	</p>
	<a class="textbtn" href={href('/about')}>{m.profile_home_more_about()}</a>
</section>

<a class="archive-cta talk" href={href('/contact')}>
	{m.profile_improvement_question()} <span class="mono">{m.profile_lets_talk()}</span>
</a>

<style>
	/* Hero: full-bleed dot field behind the name, about 80% of the first screen. */
	.hero {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-direction: column;
		justify-content: end;
		min-height: clamp(30rem, calc(88svh - 4.3rem), 56rem);
		padding-bottom: 1.25rem;
	}
	.hero :global(.hero-field) {
		inset: 0 calc(50% - 50vw);
		color: var(--ink);
		mask-image: linear-gradient(to bottom, #000 70%, transparent);
	}
	.hero :global(.hero-artifact) {
		position: absolute;
		top: clamp(0.35rem, 2svh, 1.6rem);
		right: clamp(0.25rem, 2.5vw, 2.4rem);
		z-index: 0;
		width: clamp(12.5rem, 22vw, 20.5rem);
	}
	.hero-name {
		position: relative;
		z-index: 1;
		margin: 0 0 1.5rem;
		font: 400 clamp(4rem, 12.9vw, 14rem) / 0.99 var(--font-serif);
		letter-spacing: -0.05em;
	}
	.name {
		display: inline-block;
		white-space: nowrap;
	}
	.word.italic {
		font-style: italic;
	}
	/* Letters lean away from the pointer and grow a little; the period follows in blue. */
	.l {
		--pull: 0;
		--dir: 1;
		display: inline-block;
		translate: 0 calc(var(--pull) * -0.09em);
		rotate: calc(var(--dir) * var(--pull) * -6deg);
		scale: calc(1 + var(--pull) * 0.06);
		color: color-mix(in srgb, var(--blue) calc(var(--pull) * 100%), var(--ink));
		transition:
			translate 380ms var(--ease-out),
			rotate 380ms var(--ease-out),
			scale 380ms var(--ease-out),
			color 300ms ease;
	}
	.l::before {
		content: attr(data-letter);
	}
	.l.period {
		color: var(--blue);
	}
	@media (prefers-reduced-motion: reduce) {
		.l {
			translate: none;
			rotate: none;
			scale: none;
		}
	}

	.intro {
		position: relative;
		z-index: 1;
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
	.figures {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
		margin: 0;
	}
	.figures div {
		display: flex;
		flex-direction: column-reverse;
		gap: 0.4rem;
	}
	.figures dd {
		margin: 0;
	}
	.figure {
		font: italic 400 clamp(2rem, 4vw, 4rem) / 1 var(--font-serif);
		letter-spacing: -0.07em;
	}

	.approach {
		padding-top: 4.25rem;
	}
	.approach ol {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(1.25rem, 3vw, 3rem);
		margin: 0;
		padding: 1.6rem 0 0;
		list-style: none;
	}
	.approach li {
		padding-top: 1rem;
		border-top: 2px solid var(--ink);
	}
	.approach li .mono {
		color: var(--blue);
	}
	.approach h3 {
		margin: 0.6rem 0 0.5rem;
		font: 400 clamp(1.6rem, 2.4vw, 2.2rem) / 1.1 var(--font-serif);
		letter-spacing: -0.04em;
	}
	.approach p {
		color: var(--ink-soft);
		line-height: 1.5;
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
		.hero {
			min-height: clamp(22rem, calc(64svh - 3.5rem), 34rem);
		}
		.hero :global(.hero-artifact) {
			position: relative;
			top: auto;
			right: auto;
			align-self: center;
			width: clamp(11.5rem, 52vw, 15.5rem);
			margin: 0.75rem 0 0.5rem;
		}
		.hero-name {
			margin: 0 0 1.1rem;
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
		.future,
		.figures,
		.approach ol {
			grid-template-columns: 1fr;
		}
		.approach {
			padding-top: 2.6rem;
		}
		.future {
			gap: 1.1rem;
		}
		.about {
			padding: 2.6rem 0;
		}
	}
</style>
