<script lang="ts">
	import ShareImage from '#lib/components/ShareImage.svelte';
	import OrgLink from '#lib/components/OrgLink.svelte';
	import { personRef, WEBSITE_ID } from '#lib/seo.ts';
	import { upstream } from '#lib/data/upstream.ts';
	import type { OrgKey } from '#lib/data/orgs.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { href } from '#lib/i18n.ts';

	const history: { org: OrgKey; role: string; when: string; note: string }[] = $derived([
		{
			org: 'futurelab',
			role: m.profile_role_senior(),
			when: m.profile_date_futurelab(),
			note: m.profile_history_futurelab()
		},
		{
			org: 'kilatinovasi',
			role: m.profile_role_founder(),
			when: m.profile_date_kilat(),
			note: m.profile_history_kilat()
		},
		{
			org: 'toptal',
			role: m.profile_role_freelance(),
			when: m.profile_date_toptal(),
			note: m.profile_history_toptal()
		},
		{
			org: 'turing',
			role: m.profile_role_freelance(),
			when: m.profile_date_turing(),
			note: m.profile_history_turing()
		},
		{
			org: 'automa8e',
			role: m.profile_role_react(),
			when: m.profile_date_automa(),
			note: m.profile_history_automa()
		},
		{
			org: 'embreo',
			role: m.profile_role_fullstack(),
			when: m.profile_date_embreo(),
			note: m.profile_history_embreo()
		}
	]);
</script>

<svelte:head>
	<title>{m.profile_about_title()}</title>
	<meta name="description" content={m.profile_about_description()} />
	<link rel="canonical" href={`https://azmi.web.id${href('/about')}`} />
	<meta property="og:title" content={m.profile_about_title()} />
	<meta property="og:description" content={m.profile_about_social_description()} />
	<meta property="og:url" content={`https://azmi.web.id${href('/about')}`} />
	<meta property="og:type" content="profile" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={m.profile_about_title()} />
	<meta name="twitter:description" content={m.profile_about_social_description()} />

	<!-- JSON-LD: ProfilePage + BreadcrumbList -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		name: m.profile_about_schema_name(),
		url: `https://azmi.web.id${href('/about')}`,
		inLanguage: getLocale(),
		description: m.profile_about_schema_description(),
		mainEntity: personRef,
		isPartOf: { '@id': WEBSITE_ID },
		breadcrumb: {
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: m.profile_home(),
					item: `https://azmi.web.id${href('/')}`
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: m.profile_about(),
					item: `https://azmi.web.id${href('/about')}`
				}
			]
		}
	})}<\/script>`}
</svelte:head>

<ShareImage />

<div class="about-top">
	<section class="mast">
		<p class="mono">{m.profile_about()}</p>
		<h1>Azmi Muwahid<span class="period">.</span></h1>
		<p class="deck">
			{m.profile_about_deck()}
		</p>
	</section>

	<figure class="portrait">
		<img
			src="/assets/profile.webp"
			alt={m.profile_about_portrait_alt()}
			width="819"
			height="1024"
			fetchpriority="high"
		/>
		<figcaption class="mono">Seattle, Washington</figcaption>
	</figure>
</div>

<section class="editorial">
	<h2 id="today">{m.profile_today()}</h2>
	<div>
		<p>
			{m.profile_about_today_intro()}
			<OrgLink org="futurelab" label="FutureLab.my" />
			{m.profile_about_today_founder()}
			<OrgLink org="kilatbot" />. {m.profile_about_today_kilat()}
		</p>
		<p>
			{m.profile_about_futurelab()}
		</p>
		<p>
			{m.profile_about_kilatbot()}
			<a class="inline" href={href('/projects/kilatbot')}>{m.profile_about_kilatbot_case()}</a>
			{m.profile_about_full_picture()}
		</p>
		<p>
			{m.profile_about_also_build()}
			<OrgLink org="aiclipper" />, {m.profile_about_aiclipper()}
			<a class="inline" href={href('/projects/ai-clipper-video')}>
				{m.profile_about_aiclipper_case()}
			</a>.
		</p>
	</div>
</section>

<section class="editorial">
	<h2>{m.profile_about_work_heading()}</h2>
	<div>
		<p>
			{m.profile_about_work_intro()}
		</p>
		<p>
			{m.profile_about_work_process()}
			<a class="inline" href={href('/services')}>
				{m.profile_about_consulting_examples()}
			</a>.
		</p>
	</div>
</section>

<section class="editorial">
	<h2>{m.profile_about_before_heading()}</h2>
	<p>
		{m.profile_about_studied()}
		<OrgLink org="ipb" />
		{m.profile_about_education()}
	</p>
</section>

<section class="editorial">
	<h2>{m.profile_about_experience()}</h2>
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
				<span>{m.profile_about_revogamers_role()}</span><span class="mono">
					{m.profile_about_revogamers_dates()}
				</span>
			</p>
			<p class="history-note">
				{m.profile_about_revogamers_note()}
			</p>
		</li>
	</ol>
</section>

<section class="editorial">
	<h2 id="open-source">{m.profile_about_open_source()}</h2>
	<div>
		<p>
			{m.profile_about_oss_intro()}
			<a class="inline" href={href('/projects/forge-suite')}>Forge</a>, {m.profile_about_forge_description()}
			<a class="inline" href={href('/projects/kilat-artifact')}>Kilat Artifact</a>;
			<a class="inline" href={href('/projects/pocketbase-ruby')}>pocketbase-ruby</a>;
			<a class="inline" href={href('/projects/indonesian-qris-gems')}>
				{m.profile_about_qris_gems()}
			</a>; {m.profile_about_rails_libraries()}
			<a class="inline" href={href('/projects')}>{m.profile_work_archive()}</a>.
		</p>
		<p>
			{m.profile_about_merged_intro()}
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
						? ` ${m.profile_and()} `
						: '.'}{/each}
			{m.profile_about_packages()}
			<a class="inline" href="https://rubygems.org/profiles/azmimuwahid" rel="me">RubyGems</a>
			{m.profile_about_code()}
			<a class="inline" href="https://github.com/azmi2409" target="_blank" rel="noreferrer me">
				GitHub
			</a>.
		</p>
	</div>
</section>

<section class="editorial">
	<h2>{m.profile_about_where()}</h2>
	<p>
		{m.profile_about_location()}
	</p>
</section>

<div class="endcap"><a href={href('/contact')}>{m.profile_about_contact_cta()}</a></div>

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
