// One group per purpose. Search and user-requested fetches power AI answers and citations;
// training crawlers are allowed by choice. Content-Signal (draft, contentsignals.org) states the same policy.
const signal = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';

const groups: [purpose: string, agents: string[]][] = [
	['AI search and answer engines', ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot']],
	[
		'Fetches a person asked an assistant to make',
		['ChatGPT-User', 'Claude-User', 'Perplexity-User']
	],
	[
		'AI model training',
		['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider']
	]
];

const body = [
	'User-agent: *',
	signal,
	'Allow: /',
	'',
	...groups.flatMap(([purpose, agents]) => [
		`# ${purpose}`,
		...agents.map((agent) => `User-agent: ${agent}`),
		signal,
		'Allow: /',
		''
	]),
	'Sitemap: https://azmi.web.id/sitemap.xml',
	'# Plain-text summary for language models: https://azmi.web.id/llms.txt',
	''
].join('\n');

export function GET() {
	return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
