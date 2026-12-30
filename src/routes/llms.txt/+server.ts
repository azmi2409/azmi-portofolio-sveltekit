import { getProjects } from '#lib/server/projects.ts';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { isrHeaders } from '#lib/server/isr.ts';
import { upstream } from '#lib/data/upstream.ts';
import { href } from '#lib/i18n.ts';

export async function GET() {
	const base = 'https://azmi.web.id';
	const projects = await getProjects();

	const projectList = projects
		.map((p) => `- [${p.name}](${base}/projects/${p.slug}): ${p.summary}`)
		.join('\n');

	const body = `# Azmi Muwahid

> Full-stack engineer and AI automation consultant based in Indonesia. Senior Software Engineer at FutureLab and founder of KilatBot through PT Kilat Inovasi Cerdas.

This is Azmi’s engineering portfolio, not KilatBot’s product documentation. Project pages describe engineering ownership, decisions, and constraints. Product pricing, limits, and availability belong to the product’s own site.

## Pages

- [Home](${base}): Engineering and consulting overview.
- [Services](${base}/services): AI workflow automation and integration consulting.
- [Projects](${base}/projects): Public case studies and engineering work.
- [About](${base}/about): Background and experience.
- [Writing](${base}/blog): Published articles.
- [Questions](${base}/faq): Engineer, founder, and consulting FAQ.
- [Contact](${base}/contact): Discuss a project.

## Projects

${projectList || 'No projects published yet.'}

## Writing

${
	getPublishedPosts()
		.map((p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.excerpt}`)
		.join('\n') || 'No posts yet.'
}

## Bahasa Indonesia

- [Beranda](${base}/id): Portofolio Azmi Muwahid.
- [Tentang](${base}/id/tentang): Pengalaman dan kontribusi sumber terbuka.
- [Layanan](${base}/id/layanan): Konsultasi AI dan otomasi.
- [Tanya jawab](${base}/id/faq): Pekerjaan dan kerja sama.
- [Kontak](${base}/id/kontak): Diskusikan proyek.
- [Proyek](${base}/id/proyek): Studi kasus.
${getProjects('id')
	.map((p) => `- [${p.name}](${base}${href('/projects/' + p.slug, 'id')}): ${p.summary}`)
	.join('\n')}
- [Tulisan](${base}/id/blog): Artikel teknis.
${getPublishedPosts('id')
	.map((p) => `- [${p.title}](${base}${href('/blog/' + p.slug, 'id')}): ${p.excerpt}`)
	.join('\n')}

## Public evidence and profiles

- [GitHub](https://github.com/azmi2409): Public repositories and contributions.
- [RubyGems](https://rubygems.org/profiles/azmimuwahid): Published Ruby packages.
- [LinkedIn](https://www.linkedin.com/in/azmimuwahid): Professional profile.
- [KilatBot founder attribution](https://kilatbot.com/about): Public company page identifies Azmi as founder and development lead through PT Kilat Inovasi Cerdas.
- [KilatBot](https://kilatbot.com): Canonical product site; kilat.host now redirects here.
- [KilatBot documentation](https://kilatbot.com/docs): Current product behavior and operational boundaries.
- [KilatBot pricing](https://kilatbot.com/pricing): Current plans and allowances.
- [X](https://x.com/azmikaze): Personal account.
- [Work email](mailto:azmi@kilat.host): Consulting and engineering inquiries.

## Open-source contributions

${upstream.map((p) => `- [${p.name}](${p.href})`).join('\n')}
`;

	return new Response(body, {
		headers: { 'content-type': 'text/plain; charset=utf-8', ...isrHeaders }
	});
}
