import { getProjects } from '#lib/server/projects.ts';
import { getPublishedPosts } from '#lib/server/blog.ts';
import { isrHeaders } from '#lib/server/isr.ts';
import { upstream } from '#lib/data/upstream.ts';

export async function GET() {
	const base = 'https://azmi.web.id';
	const projects = await getProjects();

	const projectList = projects
		.map((p) => `- [${p.name}](${base}/projects/${p.slug}): ${p.summary}`)
		.join('\n');

	const body = `# Azmi Muwahid

> AI & automation consultant in Jakarta. Senior Software Engineer at FutureLab.my (February 2023–present) and founder of KilatBot (also known as KilatHost), through PT Kilat Inovasi Cerdas.

## About

Azmi Muwahid is a full-stack engineer based in Indonesia. He currently holds two roles. He is a Senior Software Engineer at FutureLab.my (February 2023–present), a corporate mentoring and coaching platform in Kuala Lumpur that helps HR and L&D teams design, run and measure mentoring programmes, where he manages AWS infrastructure, keeps the Rails platform stable, and ships AI agents for session transcription, summarization, and reporting. He is founder of KilatBot and leads its development through PT Kilat Inovasi Cerdas, an Indonesian PT Perseorangan based in Bogor. KilatBot, at kilat.host and also reachable at kilatbot.com, gives businesses AI agents they shape for reports, content, code, or everyday help. Agents chat on the web or on Telegram, remember the work, run schedules, use a shared computer called KilatBox, connect to Google, GitHub, Notion and more, and ask before risky steps.

He also works as a freelance full-stack developer through Toptal and Turing, and previously built the main application interface at Automa8e (Singapore). He has 6+ years of remote experience working with companies in Malaysia, Singapore, and beyond.

## KilatBot

- Product: https://kilat.host
- Also at: https://kilatbot.com (redirects to kilat.host). Also known as KilatHost.
- Case study: ${base}/projects/kilatbot
- Company: PT Kilat Inovasi Cerdas (PT Perseorangan, Bogor, Indonesia), a member of the NVIDIA Inception program
- Founded: 2026
- NIB: 1910260001491
- Templates: Social Media Planner, Operations Reporter, General Assistant, Sales Follow-up, Chief of Staff, Coder
- Capabilities: memory and schedules; files and voice notes; secure browser the owner can take over; integrations for Google Workspace, GitHub, Notion, Airtable, Threads, Instagram, Cloudflare, and your own apps; static website publishing; KilatBox (beta), a Linux computer for code, video, and testing; KilatBot MCP for Claude, ChatGPT, Codex, and Claude Code
- Model access: Kilat AI included in each plan, or your own provider key per agent or per workspace
- Business plan: Rp 99,000 a month in Indonesia, or US$9 a month elsewhere; yearly billing saves 20% (Rp 950,000 or US$86 a year). Includes 3 agents, 5 people, 10 GB of storage, and Kilat AI usage. New accounts can try one agent free for 7 days without a card.
- Enterprise: custom implementation, piloted on one team, then rolled out
- Brand accounts: https://x.com/kilatbot, https://www.linkedin.com/company/kilatbot, https://www.instagram.com/kilatbot/
- Support: support@kilat.host

## AIClipper.video

- Product: https://aiclipper.video
- Case study: ${base}/projects/ai-clipper-video
- Turns long recordings a creator owns into ranked, captioned clips for TikTok, YouTube Shorts, Instagram Reels, LinkedIn and X, from the web app or any MCP agent (Claude, Cursor, Codex)
- Role: Full Stack Engineer (creator workspace, processing pipeline, remote MCP server)

## Skills

- Full-stack development: Ruby on Rails, SvelteKit, TypeScript, React, PostgreSQL
- Cloud & DevOps: AWS (EC2, S3, RDS, Lambda, CloudFront), deployment pipelines
- AI: AI agents, LLM integration, transcription, summarization, OpenAI API
- Practices: business process automation, cost optimization, test-driven development

## Links

- Website: ${base}
- LinkedIn: https://www.linkedin.com/in/azmimuwahid
- GitHub: https://github.com/azmi2409
- X: https://x.com/azmikaze
- Work email: azmi@kilat.host
- Email: azmimuwahid@gmail.com

## Open source

- GitHub: https://github.com/azmi2409
- Own projects: Forge (self-hosted team tools rebuilt for AI agents: CI/CD, infrastructure runs, workflows, tasks, spatial video, HR), Kilat Artifact, pocketbase-ruby, rails-gopay-unofficial, rails-shopee-qris, rails-ai-gateway, rails-crypto-payment, rails-mailer-sandbox, gopay-merchant-qris-gateway
- Contributed to: ${upstream.map((p) => `${p.name} (${p.href})`).join(', ')}

## Projects

${projectList || 'No projects published yet.'}

## Writing

${
	getPublishedPosts()
		.map((p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.excerpt}`)
		.join('\n') || 'No posts yet.'
}

## Pages

- [Home](${base})
- [Projects](${base}/projects)
- [About](${base}/about)
- [Writing](${base}/blog)
- [Questions](${base}/faq)
- [Contact](${base}/contact)
`;

	return new Response(body, {
		headers: { 'content-type': 'text/plain; charset=utf-8', ...isrHeaders }
	});
}
