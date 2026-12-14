import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const { chromium } = await import(pathToFileURL(process.argv[2]));
const base = process.argv[3] ?? 'http://localhost:4173';
const browser = await chromium.launch({ channel: 'chrome' });
try {
	const page = await browser.newPage();
	await page.goto(`${base}/robots.txt`);
	const result = await page.evaluate(async () => {
		const site = 'https://azmi.web.id';
		const check = (ok, message) => {
			if (!ok) throw Error(message);
		};
		const parser = new DOMParser();
		async function get(path) {
			const response = await fetch(path, { redirect: 'error' });
			check(
				response.status === 200 && !/noindex/i.test(response.headers.get('X-Robots-Tag')),
				path
			);
			return response.text();
		}
		check((await get('/robots.txt')).includes(`Sitemap: ${site}/sitemap.xml`), 'robots');
		const sitemap = parser.parseFromString(await get('/sitemap.xml'), 'application/xml');
		check(sitemap.documentElement.localName === 'urlset', 'invalid sitemap');
		const urls = [...sitemap.querySelectorAll('loc')].map((el) => el.textContent);
		const machine = await get('/llms.txt');
		const titles = new Set(),
			descriptions = new Set(),
			pages = new Map(),
			images = new Set();
		for (const url of urls) {
			const path = new URL(url).pathname;
			check(url === site + path && !pages.has(path), url);
			const doc = parser.parseFromString(await get(path), 'text/html');
			pages.set(path, doc);
			const one = (selector) => {
				const nodes = doc.querySelectorAll(selector);
				check(nodes.length === 1, `${path}: ${selector}`);
				return nodes[0];
			};
			check(one('[rel=canonical]').getAttribute('href') === url, path);
			check(!doc.querySelector('meta[name=robots][content*="noindex" i]'), path);
			const title = one('title').textContent,
				desc = one('meta[name=description]').content;
			check(
				title && desc && !titles.has(title) && !descriptions.has(desc),
				`duplicate metadata ${path}`
			);
			titles.add(title);
			descriptions.add(desc);
			check(one('main h1').textContent.trim() && one('main').textContent.length > 100, path);
			let level = 0;
			for (const heading of doc.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)')) {
				const next = Number(heading.tagName[1]);
				check(next <= level + 1, `heading gap ${path}: ${heading.textContent}`);
				level = next;
			}
			for (const prop of ['title', 'description', 'type', 'url', 'image', 'site_name'])
				check(one(`meta[property="og:${prop}"]`).content, path);
			for (const prop of ['title', 'description', 'card', 'image'])
				check(one(`meta[name="twitter:${prop}"]`).content, path);
			check(one('meta[property="og:url"]').content === url, path);
			const nodes = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((el) =>
				JSON.parse(el.textContent)
			);
			const schema = (type) => nodes.find((node) => node['@type'] === type);
			const person = site + '/#person';
			check(schema('Person')['@id'] === person && schema('WebSite').author['@id'] === person, path);
			if (path === '/') check(one('h1').textContent.includes('Azmi Muwahid'), path);
			if (path === '/about') check(schema('ProfilePage').mainEntity['@id'] === person, path);
			if (path.startsWith('/blog/'))
				check(
					schema('BlogPosting').author['@id'] === person &&
						one('article time:first-of-type').dateTime === schema('BlogPosting').datePublished,
					path
				);
			if (path === '/faq') {
				const clean = (text) =>
					text
						.replace(/\s+/g, ' ')
						.replace(/ +([.,;])/g, '$1')
						.trim();
				for (const q of schema('FAQPage').mainEntity)
					check(clean(one('main').textContent).includes(clean(q.acceptedAnswer.text)), q.name);
			}
			if (schema('Service')) {
				check(schema('Service').provider['@id'] === person, path);
				for (const [lang, route] of Object.entries({ en: '/services', id: '/id/layanan' }))
					check(one(`link[hreflang=${lang}]`).href === site + route, path);
			}
			check(doc.documentElement.lang === (path === '/id/layanan' ? 'id' : 'en'), path);
			for (const img of doc.querySelectorAll('img,meta[property="og:image"]')) {
				const src = new URL(img.getAttribute('src') ?? img.content, url);
				if (src.origin === site) images.add(src.pathname);
			}
		}
		const seen = new Set(['/']);
		for (const path of seen) {
			for (const link of pages.get(path).querySelectorAll('a[href]')) {
				const url = new URL(link.getAttribute('href'), site + path);
				if (url.origin !== site) continue;
				const target = pages.get(url.pathname);
				check(
					target && (!url.hash || target.getElementById(decodeURIComponent(url.hash.slice(1)))),
					`${path}: ${url}`
				);
				seen.add(url.pathname);
			}
		}
		for (const path of pages.keys())
			check(seen.has(path) && machine.includes(site + path), `undiscoverable ${path}`);
		for (const src of images) {
			const res = await fetch(src, { method: 'HEAD', redirect: 'error' });
			check(res.ok && res.headers.get('content-type')?.startsWith('image/'), src);
		}
		return { pages: seen.size, images: images.size };
	});
	for (const path of [
		'/blog/building-modern-blog-sveltekit',
		'/blog/career-lessons-senior-developer',
		'/projects/futurelab-ai-workflows',
		'/unknown-seo-check'
	]) {
		const r = await fetch(base + path);
		assert.equal(r.status, 404, path);
		assert.match(await r.text(), /name="robots" content="noindex"/);
	}
	for (const [path, target] of [
		['/about/', '/about'],
		['/projects/kilatbot/', '/projects/kilatbot'],
		['/projects/kilat-host', '/projects/kilatbot'],
		['/projects/kilat-store/', '/projects/kilatbot']
	]) {
		const r = await fetch(base + path + '?ref=test', { redirect: 'manual' });
		assert.ok([301, 308].includes(r.status), path);
		const location = new URL(r.headers.get('location'), r.url);
		assert.equal(location.pathname + location.search, target + '?ref=test');
	}
	console.log('SEO crawl passed', result);
} finally {
	await browser.close();
}
