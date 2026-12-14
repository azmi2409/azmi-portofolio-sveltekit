# Search and authority review · 14 December 2026

## Production baseline

GET [production](https://azmi.web.id/) and all 27 sitemap URLs: 200, one title, description, canonical, H1, OG image and X card each. No X-Robots-Tag observed. Six fixed pages, 18 public case studies, three posts. `/about/` and HTTP root: 308; www `/about` and `/projects/kilat-host`: 301; one hop each. Unknown path: 404. Vercel serves SvelteKit 3 SSR; MDX metadata controls listings, detail loaders reject drafts, CDN caches selected responses for one hour with stale revalidation. Client import globs still include unpublished files. Keep confidential drafts out of the public repository entirely.

[Robots](https://azmi.web.id/robots.txt), [sitemap](https://azmi.web.id/sitemap.xml) and [llms.txt](https://azmi.web.id/llms.txt) returned 200. Googlebot, bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot user-agent probes each got 200 and 30,145 bytes at root. Not verified bot identities. Wildcard allows search; explicit search, user retrieval and training groups independently allow access. Keep policy and WAF unchanged. Content-Signal is a draft; llms.txt is optional documentation. See [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) and [Google AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Check real requests in edge logs against vendor IP lists or supported DNS verification, not user-agent alone.

Home, About, FAQ and contact already identify FutureLab, KilatBot and Bogor. Home promotes Jakarta without distinguishing residence. Shared Person, WebSite, organization, breadcrumbs, project types, BlogPosting and [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) exist. Person carries [Service](https://schema.org/Service) geography. Article pages duplicate site name and author details. The public JavaScript article ends with an unrelated half-written SvelteKit tutorial. Commercial entry point is email; no form completion to measure. Existing analytics: deferred GA4, optional GTM, Vercel Analytics and Speed Insights. No account reports supplied. Three.js already waits for interaction and idle time, pauses offscreen; fonts are local, covers prioritized and secondary screenshots lazy. PSI mobile timed out, desktop quota exhausted. No field pass inferred.

[Product](https://kilat.host/) self-canonicalizes; kilatbot.com redirects there (301). Personal FAQ, case study and machine summary copied mutable quotas. Case studies already have roles, ownership, outcome and stack; not all supply comparative results or primary sources. Open-source links often land on repository roots. Indonesian results for “konsultan AI” and “otomasi bisnis” include [consulting](https://pakaiai.id/konsultan-ai) and [workflow integration](https://pakaiai.id/otomasi_bisnis). Evidence of language and competing offers, not volume or demand. One bilingual offer, not five speculative pages or city variants.

## Reconciled plan

Effort: S under half a day, M up to two days, L ongoing. Paths relative to `src` unless noted.

| Priority / task | Current state and decision                                                                                                                                     | Scope                                                 | Benefit                                    | Effort / dependency                   | Acceptance and verification                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------ | ------------------------------------- | ------------------------------------------------------------------------------ |
| P0 publication  | Server filters drafts; keep them outside client globs. Keep working redirects and robots, align sitemap dates.                                                 | content, routes/sitemap.xml, lib/server               | No draft pages or stale discovery          | S / public inventory                  | Crawl sitemap, aliases, drafts and internal links; inspect build chunks        |
| P0 identity     | Animated letter nodes, inconsistent location, repeated schema. Expose one name, keep hover, link stable entities, remove unsubstantiated employer percentages. | routes home, layout, about, blog, projects            | Readable identity and accurate attribution | M / existing bio                      | SSR and Chrome accessibility tree agree; parse JSON-LD and test reduced motion |
| P1 evidence     | Product duplication and weak source links. Replace limits with canonical links, distinguish contributor from creator.                                          | lib/data, routes/faq and llms.txt, content/projects   | Fewer stale claims                         | M / public product and source records | Compare FAQ to HTML, follow evidence, verify dates                             |
| P1 consulting   | No services route. Show process, trade-offs, examples and inquiry path in English and Indonesian.                                                              | routes/services, routes/id, components, hooks, layout | Qualified inquiries                        | M / case studies                      | Reciprocal alternates, self-canonicals, correct language, mobile email path    |
| P1 articles     | Missing experiment context, comparison and visible revisions. Edit existing posts only.                                                                        | content/blog, routes/blog                             | Reproducible reading                       | M / upstream sources                  | Check headings, links, dates, limitations and mobile rendering                 |
| P2 measurement  | Page views but no confirmed leads or personal prompt dataset. Record intent separately, define repeated cohorts.                                               | routes/contact, root measurement guide                | Honest funnel and citation baseline        | S / analytics access for receipt      | Test local events; reconcile with actual inquiries manually                    |
| P2 authority    | Aggregate backlink totals only; no approval for new research. Audit export and request attribution after review.                                               | External accounts, editorial queue                    | Evidence over link volume                  | L / owner exports and approval        | Review referring pages, published attribution and monthly search reports       |
| P0 release      | No working documented regression command. Add production-style crawl and deployment gates.                                                                     | root scripts and README                               | Catch broken releases                      | M / built preview                     | Types, formatting, build, crawl, Chrome, rich-result review                    |

## Implementation report · local build, not deployed

Editorial reassessment out of 100, not a ranking forecast. Initial ratings below are a fresh judgment of the live site, not a copy of the supplied scores. External authority cannot be rescored from aggregates.

| Dimension            | Production | Preview | Basis                                                                                               |
| -------------------- | ---------: | ------: | --------------------------------------------------------------------------------------------------- |
| On-page              |         83 |      91 | Removed unrelated draft ending, corrected heading levels and author metadata                        |
| Technical            |         83 |      91 | Chrome confirmed fragmented H1, now one accessible name; draft chunks excluded and redirects tested |
| AIO                  |         82 |      88 | Consistent location, concise answers and linked sources; actual retrieval unknown                   |
| GEO                  |         78 |      85 | Direct evidence and methodology limits; private logs still unavailable                              |
| Personal credibility |         84 |      90 | Four direct merged PRs and RubyGems evidence, no unsupported employer impact figures                |
| Off-page             |    Unknown | Unknown | Needs referring pages and independent attribution review                                            |
| Commercial           |         60 |      78 | Two localized routes for one offer; no demand or lead history                                       |

**Files:** `src/hooks.server.ts`, `src/routes` (layout, home, about, contact, FAQ, blog, project detail, sitemap, llms, services and id/layanan), `src/lib/components` (Navigation, Footer, FaqSection, ServicePage), `src/lib/data/{faq,upstream}.ts`, `src/lib/server/projects.ts`, `src/app.css`, `src/content` (three articles, three moved drafts and six case studies: KilatBot, AIClipper, Mentor Matcher, QRIS, PocketBase and portfolio), `.prettierignore` (generated design artifacts), `scripts/check-seo.mjs`, `README.md`, `SEO.md`. Reused SSR, MDX, share cards, FAQ data, schema identifiers, motion and analytics. No project dependency changes.

**Checks:** type check 811 files, zero warnings or errors; Prettier and Vercel build passed. Build warns about a deferred 742 KB chunk (187 KB gzip). No existing unit runner. Chrome DOM crawl passed 29 pages versus 27 live, 31 images, internal navigation and fragments, metadata uniqueness, JSON-LD parsing and selected graph invariants, FAQ parity, XML, robots, redirects with queries, draft and missing-page 404s. No unpublished slugs found in client build. Chrome tested desktop hover, reduced motion, mobile menu, language switching and contact actions. Four custom event names queued locally, not confirmed at collector. Axe 4.14.1 WCAG A/AA subset: no violations in 15 page/viewport checks after fixing logo label, code overflow and unlabeled checkboxes. Additional no-JS 320px spot checks passed. Not a full accessibility certification.

**Performance:** single unthrottled Chrome loads, production network versus localhost, different analytics delivery. Initial observation window only, not a controlled speed comparison or p75. Mobile CLS varied between runs and was higher in the last local sample. No field INP available. Recheck font swaps and field distributions after release.

| Viewport               | Production LCP (ms) | Preview LCP (ms) | Production CLS | Preview CLS |
| ---------------------- | ------------------: | ---------------: | -------------: | ----------: |
| 390 px, reduced motion |                 328 |              180 |         0.0163 |      0.0304 |
| 1440 px                |                 348 |              276 |         0.0064 |      0.0061 |

**Evidence limits:** [RubyGems profile](https://rubygems.org/profiles/azmimuwahid) and [KilatBot founder page](https://kilat.host/about) corroborate attribution. Codexia has no public implementation to cross-check. Mentor Matcher demo omitted pending consent review. Article examples are source-checked, not runtime-tested. KilatBot counts remain explicitly author-reported; do not reuse as verified portfolio results. External validator results, platform account data and deployment remain outstanding.

## Owner actions and review queue

- **P1, agent engineering and FinOps:** isolation, multi-tenancy, memory and production costs need architecture sign-off, redacted traces, defined workloads and dated bills. Compare gVisor and Firecracker only with reproducible workloads and equivalent hardware. Do not infer implementation from a public demo.
- **P1, Ruby:** build a public Rails MCP sample with explicit permissions and integration tests. Extend the existing comparison with a tested environment, not another near-duplicate post.
- **P1, AI search:** monthly Indonesian SaaS experiment update after prompt and export review. Keep a dated changelog including negative results, settings, denominator changes and confounders. Only chart verified series. No raw customer prompts.
- **P2, applied automation:** QRIS, small-business workflow, Gemini/FFmpeg clipping, solo founder lessons and cloud optimization need reviewed code, screenshots or measured examples. No new research archive until there is material. Translate more pages only after native review and evidence from Indonesian queries or inquiries.
- **P2, reputation:** supplied Semrush snapshot: 2/100, 1,211 links (1,059 follow, 152 nofollow), 279 domains. Report timed out; no rows, anchor distribution or Indonesian/US keyword data. Unknown, not zero. Export referring page, domain, anchor, target, follow flag and dates. Group by domain/template, inspect relevant editorial context, repeated anchors, sitewide patterns and suspicious spikes, resolve final status and repair real historical targets. Never disavow by score alone. GitHub and KilatBot already identify Azmi; review GitHub README, LinkedIn, AIClipper and RubyGems attribution before requesting edits. Employer credit requires approval. Offer original work to Ruby Weekly, engineering communities, conferences and podcasts; request canonical attribution on syndication. No automated outreach.

## Measurement protocol v1

Personal baseline: **not measured** (no responses; rates undefined). KilatBot article observations are not portfolio measurements. Monthly, run each prompt three times per search experience in fresh sessions, with stable locale, region, personalization and search mode. Include Google AI Overviews and AI Mode separately, Bing/Copilot, ChatGPT, Claude, Perplexity and Gemini. Keep translations and search-off controls separate. Record absent overviews as valid no-answer results; record transport failures separately and rerun. Store one private row per response:

```text
date_utc,platform,model_or_experience,search_enabled,language,region,personalization,cohort,prompt,repeat,mentioned_entities,cited_domains,cited_urls,citation_accuracy,competitors,incorrect_claims,answer_reference
```

**Branded**

1. Who is Azmi Muwahid?
2. What is Azmi Muwahid known for?
3. Who founded KilatBot?
4. What is Azmi Muwahid's professional background?
5. What open-source projects has Azmi Muwahid contributed to?
6. What is the relationship between Azmi Muwahid and KilatBot?

**Nonbranded**

1. AI automation consultants in Indonesia.
2. AI agent engineers in Indonesia.
3. Ruby AI agent developers.
4. MCP server development consultants.
5. AI infrastructure consultants in Southeast Asia.
6. Founders building AI agent platforms in Indonesia.
7. Practical production AI agent architecture examples.
8. Ruby on Rails AI automation experts.

Group by cohort, month and settings. Count responses once: N valid trials, M mentioning the correct person, C linking to the exact azmi.web.id host, B doing both. Report counts, M/N, C/N and B/M (conditional citation; C/M only when every citation also mentions Azmi). Zero denominator means unavailable. Check each citation against the linked claim; separate wrong identities and unsupported statements. Synthetic visibility is not traffic.

**Release and monthly checks:** owner verifies [Google Search Console](https://search.google.com/search-console/), [Bing Webmaster Tools](https://www.bing.com/webmasters/), domain ownership, sitemap receipt, crawl issues, coverage, exclusions, selected canonicals and rich-result reports. Use [Schema.org validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results) separately on About, both article formats, project and service samples. Do not add fictitious reviews or prices to qualify. No IndexNow key or submission without owner setup and a measured freshness problem. Compare 28-day clicks, impressions, CTR and position by branded query, page, country and device. Check [field vitals](https://web.dev/articles/vitals) at p75 for mobile and desktop separately: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. Inspect Vercel Speed Insights and CrUX, not just lab timings.

Check Vercel custom event entitlement and receipt for `language_switch` (to), `consultation_email_click` (lang), `work_email_click` and `work_email_copied` (no properties). Check GA4 and optional GTM for duplicate collection. No recipient, message or form data in custom properties. Mail links indicate intent only. Privately count unique, qualified inquiries actually received by month and stated source; do not infer completed sends from clicks. See [release and rollback](README.md).
