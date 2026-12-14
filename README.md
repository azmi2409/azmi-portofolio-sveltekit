# Azmi Muwahid Portfolio

SvelteKit 3, Svelte 5, Tailwind CSS, mdsvex and Vercel (Node 24). Server-rendered pages, local fonts, CSS entrances and interaction-deferred three.js fields. No runtime CMS.

## Development

```sh
yarn install --frozen-lockfile
yarn dev
```

Project and blog filenames under `src/content/{projects,blog}` become slugs. Keep unpublished MDX in the corresponding `drafts/` subfolder, outside the client import globs. Never commit confidential material. For publication move reviewed files up one level and set `published: true` for projects or `status: published` for articles. Maintain meaningful project dates in `src/lib/server/projects.ts`, post `updatedAt` in frontmatter and fixed-page dates in `src/routes/sitemap.xml/+server.ts`. Keep product terms on the product site.

## English and Indonesian

English URLs stay unprefixed. `/id` uses Indonesian, with translated section paths defined in `project.inlang/paraglide.config.ts`. The header switch reloads the corresponding URL; no cookies, IP redirects or runtime translation requests. Paraglide generates `src/lib/paraglide` from `messages/en.json` and `messages/id.json` on dev, check and build. Edit the catalogs together, not the generated files.

For an Indonesian article or project, add `id/<same-slug>.mdx` under the original's content folder. Translate the entire body and all editorial fields from the corresponding example. Keep links localized. Dates, publication status, repository URLs and assets come from the English original. Each translation's `sourceHash` names the English revision it was made from; editing the English file fails the build with the new hash until the translation is updated to match. Until the translation exists, the English entry has no language switch or alternate and is absent from Indonesian listings. Leave unfinished translations outside the `id/` glob.

## Release

1. Run `yarn run check`, `yarn lint`, `yarn build`, then `yarn preview --host 127.0.0.1`.
2. With Chrome installed, run `node scripts/check-seo.mjs /absolute/path/to/playwright-core/index.mjs http://127.0.0.1:4173` in another terminal. Install tooling outside the project if needed: `npm install --prefix /tmp/portfolio-qa playwright-core`. This checks initial HTML without executing page scripts. Check both service languages, menu, theme, keyboard focus, reduced motion and inquiry links in a hydrated browser too.
3. Review [search gates](SEO.md), approve content and deploy the reviewed revision to a Vercel preview using Node 24. Keep existing project settings and environment. Check preview responses, then promote the approved deployment in Vercel. Repeat the crawl with `https://azmi.web.id` as the final argument; verify HTTP and www redirects, analytics delivery and real crawler access separately.
4. If production regresses, use Vercel Instant Rollback to restore the previous known-good deployment. Check root, sitemap, both retired project redirects and contact. Revert the offending revision on the deployment branch before the next release. Review CDN cache state if old HTML persists.
