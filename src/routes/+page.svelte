<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import HeroCenterpiece from '#lib/components/HeroCenterpiece.svelte';
	import HeroDots from '#lib/components/HeroDots.svelte';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import CopyEmailPill from '#lib/components/CopyEmailPill.svelte';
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
		<div class="intro-meta">
			<CopyEmailPill />
			<span class="mono">
				<a class="inline" href={href('/services')}>{m.profile_home_consulting()}</a> · Bogor, Indonesia
			</span>
		</div>
	</div>
</section>

<section id="work" aria-labelledby="work-heading">
	<div class="sectionhead mono">
		<h2 id="work-heading" class="mono">{m.profile_selected_work()}</h2>
		<span>{m.profile_home_products()}</span>
	</div>

	<div class="bento-grid">
		<article class="bento-tile bento-hero">
			<div class="tile-copy">
				<div class="tile-meta mono">
					<span class="tag-pill">01 · {m.profile_home_small_teams()}</span>
					<span class="tile-date">2026</span>
				</div>
				<h3 class="tile-title hero-title">
					<span class="mark-badge kilat-badge" aria-hidden="true">
						<svg class="mark" viewBox="0 0 100 100">
							<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
								d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
							/>
						</svg>
					</span>
					<span>KilatBot</span>
				</h3>
				<p class="tile-summary">{m.profile_home_kilatbot_summary()}</p>
				<p class="tile-links">
					<a class="textbtn" href={href('/projects/kilatbot')}>{m.profile_read_case_study()}</a>
					<a class="textbtn" href="https://kilat.host" target="_blank" rel="noreferrer">
						kilat.host ↗
					</a>
				</p>
			</div>
			<figure class="preview-frame chat">
				<figcaption class="panelhead">
					<svg class="bolt" viewBox="0 0 100 100" aria-hidden="true">
						<path d="M50.07 5.5 30.79 56h21L37.74 92.78A44.5 44.5 0 0 1 50.07 5.5Z" /><path
							d="M49.93 94.5 69.21 44h-21l14.05-36.78A44.5 44.5 0 0 1 49.93 94.5Z"
						/>
					</svg>
					<span class="mono">{m.profile_home_owner_chat()}</span>
				</figcaption>
				<div class="preview-media">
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
				</div>
			</figure>
		</article>

		<article class="bento-tile bento-clipper">
			<div class="tile-copy">
				<div class="tile-meta mono">
					<span class="tag-pill">02 · {m.profile_home_video_clipping()}</span>
					<span class="tile-date">2026</span>
				</div>
				<h3 class="tile-title">
					<img class="mark-img" src="/assets/marks/aiclipper.webp" alt="" width="64" height="64" />
					<span>AIClipper</span>
				</h3>
				<p class="tile-summary">{m.profile_home_clipper_summary()}</p>
				<p class="tile-links">
					<a class="textbtn" href={href('/projects/ai-clipper-video')}>
						{m.profile_read_case_study()}
					</a>
					<a class="textbtn" href="https://aiclipper.video" target="_blank" rel="noreferrer">
						aiclipper.video ↗
					</a>
				</p>
			</div>
			<figure class="preview-frame shot">
				<div class="preview-media">
					<img
						src="/images/projects/aiclipper-studio.webp"
						alt={m.profile_home_clipper_alt()}
						width="1160"
						height="530"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<figcaption class="preview-caption mono">{m.profile_home_clipper_caption()}</figcaption>
			</figure>
		</article>

		<article class="bento-tile bento-lampblack">
			<div class="tile-copy">
				<div class="tile-meta mono">
					<span class="tag-pill">03 · {m.profile_home_lampblack_tag()}</span>
					<span class="tile-date">2026</span>
				</div>
				<h3 class="tile-title">
					<span class="mark-badge lampblack-badge" aria-hidden="true">
						<svg class="mark" viewBox="0 0 100 100">
							<path d="M32 22h36l-6-8H38l-6 8Z" />
							<path d="M30 26h40l-5 44H35l-5-44Zm12 10 3 24h10l3-24H42Z" fill-rule="evenodd" />
							<rect x="33" y="74" width="34" height="8" rx="3" />
							<rect x="44" y="84" width="12" height="6" rx="2" />
						</svg>
					</span>
					<span>LampblackTD</span>
				</h3>
				<p class="tile-summary">{m.profile_home_lampblack_summary()}</p>
				<p class="tile-links">
					<a class="textbtn" href={href('/projects/lampblacktd')}>{m.profile_read_case_study()}</a>
					<a class="textbtn" href="https://play.lampblack.web.id" target="_blank" rel="noreferrer">
						play.lampblack.web.id ↗
					</a>
				</p>
			</div>
			<div class="lampblack-visual">
				<figure class="preview-frame lampblack-preview">
					<div class="preview-media">
						<img
							src="/images/projects/lampblacktd.webp"
							alt={m.profile_home_lampblack_alt()}
							width="1440"
							height="830"
							loading="lazy"
							decoding="async"
						/>
					</div>
				</figure>
				<dl class="figures">
					<div>
						<dt class="mono">{m.profile_home_lampblack_renderer()}</dt>
						<dd class="figure">Three.js</dd>
					</div>
					<div>
						<dt class="mono">{m.profile_home_lampblack_multiplayer()}</dt>
						<dd class="figure">Blood</dd>
					</div>
				</dl>
			</div>
		</article>
	</div>

	<a class="archive-cta" href={href('/projects')}>
		<span>{m.profile_home_explore_archive()}</span>
		<span class="mono">{m.profile_project_count({ count: data.projectCount })} →</span>
	</a>
</section>

<section id="approach" class="approach" aria-labelledby="approach-heading">
	<div class="sectionhead mono">
		<h2 id="approach-heading" class="mono">{m.profile_home_approach_heading()}</h2>
		<span>{m.profile_home_remote_experience()}</span>
	</div>
	<ol>
		{#each steps as step, index (step.title)}
			<li data-reveal style="--i: {index}">
				<span class="step-index mono">0{index + 1}</span>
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
		<OrgLink org="rails" />, <OrgLink org="typescript" />{m.profile_home_about_and()}
		<OrgLink org="go" />. {m.profile_home_about_alongside()}
		<OrgLink org="futurelab" />
		{m.profile_and()}
		<OrgLink org="kilatbot" />, {m.profile_home_about_freelance()}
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
	<span>{m.profile_improvement_question()}</span>
	<span class="mono">{m.profile_lets_talk()} →</span>
</a>

<style>
	/* Hero: full-bleed dot field behind the name, about 80% of the first screen. */
	.hero {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-direction: column;
		justify-content: end;
		min-height: clamp(29rem, calc(86svh - 4.5rem), 54rem);
		padding-bottom: 1.25rem;
	}
	.hero :global(.hero-field) {
		inset: 0 calc(50% - 50vw);
		color: var(--ink);
		mask-image: linear-gradient(to bottom, #000 70%, transparent);
	}
	.hero :global(.hero-artifact) {
		flex: none;
		align-self: flex-end;
		margin: clamp(0.35rem, 2svh, 1.6rem) clamp(0.25rem, 2.5vw, 2.4rem) auto 0;
		width: clamp(12.5rem, min(22vw, 34svh), 20.5rem);
	}
	.hero-name {
		margin: 0 0 1.6rem;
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
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1.5rem;
		padding-bottom: 2.4rem;
	}
	.intro p {
		max-width: 32rem;
		font-size: clamp(1.15rem, 1.65vw, 1.55rem);
		letter-spacing: -0.025em;
		line-height: 1.34;
	}
	.intro-meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.65rem;
		text-align: right;
		color: var(--ink-soft);
	}
	.sectionhead h2 {
		margin: 0;
	}

	/* ============================================================
	   Selected Work — Asymmetric 3-tile editorial bento grid.
	   Flat 2.0 hairline depth, opaque surfaces for WCAG readability.
	   ============================================================ */
	.bento-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
		margin-top: 0.9rem;
	}
	.bento-tile {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
		padding: clamp(1.35rem, 2.6vw, 2.25rem);
		border: 1px solid var(--hairline);
		border-radius: 1.25rem;
		background: var(--surface);
		color: var(--ink);
		box-shadow: var(--tile-shadow);
		overflow: hidden;
		transition:
			transform 360ms var(--ease-spring),
			border-color 200ms ease,
			box-shadow 320ms var(--ease-out);
	}
	.bento-tile::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		pointer-events: none;
	}
	.bento-hero::before {
		background: radial-gradient(
			circle at 0% 0%,
			color-mix(in srgb, var(--blue) 9%, transparent),
			transparent 55%
		);
	}
	.bento-clipper::before {
		background: radial-gradient(
			circle at 100% 0%,
			color-mix(in srgb, #6951d7 8%, transparent),
			transparent 58%
		);
	}
	.bento-lampblack::before {
		background: radial-gradient(
			circle at 100% 0%,
			color-mix(in srgb, #d97706 8%, transparent),
			transparent 58%
		);
	}

	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.bento-tile:hover {
			transform: translateY(-4px);
			border-color: var(--hairline-strong);
			box-shadow: var(--tile-shadow-hover);
		}
		.bento-tile:hover .preview-media img {
			transform: scale(1.018);
		}
	}

	.tile-copy {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}
	.tile-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 0.75rem;
		color: var(--ink-soft);
	}
	.tag-pill {
		display: inline-flex;
		align-items: center;
		padding: 0.24rem 0.65rem;
		border: 1px solid var(--hairline);
		border-radius: 999px;
		background: var(--paper);
		color: var(--ink-soft);
		font-size: 0.7rem;
		line-height: 1.3;
	}
	.tile-date {
		font-size: 0.72rem;
		color: var(--ink-soft);
	}

	.tile-title {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font: 400 clamp(1.85rem, 2.8vw, 2.65rem) / 1.06 var(--font-serif);
		letter-spacing: -0.04em;
	}
	.tile-title.hero-title {
		font-size: clamp(2.45rem, 4.4vw, 4.1rem);
		letter-spacing: -0.045em;
	}

	.mark-badge {
		display: grid;
		place-items: center;
		flex: none;
		width: 0.86em;
		height: 0.86em;
		border-radius: 0.22em;
		background: var(--blue-fill);
		color: var(--blue-ink);
	}
	.lampblack-badge {
		background: #1e1c1a;
		color: #d4e69a;
		border: 1px solid var(--hairline);
	}
	.mark-badge .mark {
		width: 68%;
		height: 68%;
		fill: currentColor;
	}
	.mark-img {
		flex: none;
		width: 1.05em;
		height: 1.05em;
		border-radius: 0.22em;
		border: 1px solid var(--hairline);
		object-fit: cover;
	}

	.tile-summary {
		max-width: 38ch;
		color: var(--ink-soft);
		font-size: 1.04rem;
		line-height: 1.5;
	}
	.bento-hero .tile-summary {
		font-size: clamp(1.06rem, 1.3vw, 1.2rem);
		max-width: 34ch;
	}

	.tile-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.35rem;
		margin-top: 0.15rem;
	}
	.tile-links .textbtn {
		margin-top: 0;
		font-size: 0.92rem;
	}

	/* Lightweight framed previews inside bento tiles. */
	.preview-frame {
		margin: 0;
		border: 1px solid var(--hairline-strong);
		border-radius: 0.9rem;
		background: var(--paper);
		overflow: hidden;
	}
	.preview-media {
		overflow: hidden;
	}
	.preview-media img {
		display: block;
		width: 100%;
		height: auto;
		transition: transform 420ms var(--ease-out);
	}

	.chat {
		background: #f7f8f2;
		color: #1b211f;
	}
	.panelhead {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.7rem 1rem;
		border-bottom: 1px solid #d7d9ce;
		font-size: 0.72rem;
	}
	.bolt {
		width: 1.2rem;
		height: 1.2rem;
		fill: currentColor;
	}
	.chat .preview-media img {
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: center 26%;
	}
	.chat .chat-dark {
		display: none;
	}
	:global(.dark) .chat {
		background: #171614;
		color: #edece5;
	}
	:global(.dark) .panelhead {
		border-color: #2f2d28;
	}
	:global(.dark) .chat .chat-light {
		display: none;
	}
	:global(.dark) .chat .chat-dark {
		display: block;
	}

	.shot .preview-media img {
		aspect-ratio: 1160 / 530;
		object-fit: cover;
		object-position: center;
	}
	.preview-caption {
		padding: 0.65rem 0.9rem;
		border-top: 1px solid var(--hairline);
		color: var(--ink-soft);
		font-size: 0.68rem;
	}

	.lampblack-visual {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.lampblack-preview .preview-media img {
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: center;
	}
	.figures {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.65rem;
		margin: 0;
	}
	.figures div {
		display: flex;
		flex-direction: column-reverse;
		gap: 0.3rem;
		padding: 0.75rem 0.85rem;
		border: 1px solid var(--hairline);
		border-radius: 0.75rem;
		background: var(--paper);
	}
	.figures dt {
		color: var(--ink-soft);
		font-size: 0.66rem;
		line-height: 1.35;
	}
	.figures dd {
		margin: 0;
	}
	.figure {
		font: italic 400 clamp(1.35rem, 2vw, 1.85rem) / 1.05 var(--font-serif);
		letter-spacing: -0.04em;
		color: var(--ink);
	}

	/* ============================================================
	   Approach — 01/02/03 process steps with hairline cards & reveals
	   ============================================================ */
	.approach {
		padding-top: 4.5rem;
	}
	.approach ol {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
		margin: 0;
		padding: 1.25rem 0 0;
		list-style: none;
	}
	.approach li {
		padding: 1.45rem 1.4rem 1.5rem;
		border: 1px solid var(--hairline);
		border-radius: 1rem;
		background: var(--surface);
		box-shadow: var(--tile-shadow);
	}
	.step-index {
		display: inline-flex;
		align-items: center;
		padding: 0.2rem 0.55rem;
		border: 1px solid color-mix(in srgb, var(--blue) 28%, transparent);
		border-radius: 999px;
		background: color-mix(in srgb, var(--blue) 8%, transparent);
		color: var(--blue);
		font-size: 0.72rem;
	}
	.approach h3 {
		margin: 0.85rem 0 0.55rem;
		font: 400 clamp(1.45rem, 2.2vw, 1.95rem) / 1.12 var(--font-serif);
		letter-spacing: -0.035em;
	}
	.approach p {
		color: var(--ink-soft);
		font-size: 0.98rem;
		line-height: 1.55;
	}

	.archive-cta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 1.25rem;
		padding: 1.25rem 0;
		border-bottom: 1px solid var(--rule);
		font-size: 1.15rem;
		transition: color 160ms ease;
	}
	.archive-cta:hover {
		color: var(--blue);
	}

	.about {
		max-width: 42rem;
		padding: 4.5rem 0;
	}
	.about h2 {
		font: 400 clamp(2rem, 4vw, 3.5rem) / 1.08 var(--font-serif);
		letter-spacing: -0.045em;
	}
	.about > p {
		margin-top: 1.1rem;
		font-size: 1.2rem;
		line-height: 1.5;
	}
	.about .oss {
		color: var(--ink-soft);
		font-size: 1rem;
		line-height: 1.6;
	}

	.talk {
		margin-top: 0;
		border-top: 1px solid var(--rule);
		border-bottom: 0;
		padding: 1.6rem 0;
		font: 400 clamp(1.5rem, 2.6vw, 2.35rem) / 1.15 var(--font-serif);
		letter-spacing: -0.04em;
	}
	.talk .mono {
		flex: none;
		color: var(--blue);
	}

	@media (min-width: 900px) {
		.bento-grid {
			grid-template-columns: repeat(12, minmax(0, 1fr));
			gap: 1.1rem;
		}
		.bento-hero {
			grid-column: 1 / -1;
			display: grid;
			grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
			align-items: center;
			gap: clamp(1.5rem, 3.5vw, 3.5rem);
			padding: clamp(1.85rem, 3.2vw, 2.85rem);
		}
		.bento-clipper {
			grid-column: span 7;
		}
		.bento-lampblack {
			grid-column: span 5;
		}
		.approach ol {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 1.1rem;
		}
	}

	@media (max-width: 720px) {
		.hero {
			min-height: clamp(22rem, calc(64svh - 3.5rem), 34rem);
		}
		.hero :global(.hero-artifact) {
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
			gap: 1rem;
			padding-bottom: 1.6rem;
		}
		.intro-meta {
			align-items: flex-start;
			text-align: left;
		}
		.figures {
			grid-template-columns: 1fr;
		}
		.approach {
			padding-top: 2.8rem;
		}
		.about {
			padding: 2.8rem 0;
		}
	}
</style>
