/**
 * Visible FAQ copy and the source for FAQPage JSON-LD.
 * Answer text is the concatenation of each part, so the structured data matches the HTML.
 */

export interface FaqPart {
	text: string;
	href?: string;
}

export interface FaqItem {
	question: string;
	answer: FaqPart[];
}

export const faqItems: FaqItem[] = [
	{
		question: 'Who is Azmi Muwahid?',
		answer: [
			{
				text: 'Azmi Muwahid is a full-stack engineer based in Indonesia. He is a Senior Software Engineer at FutureLab (February 2023–present) and founder of KilatBot, AI agents for small business owners, through PT Kilat Inovasi Cerdas. KilatBot is also known as KilatHost.'
			}
		]
	},
	{
		question: 'What does Azmi Muwahid build?',
		answer: [
			{ text: 'He builds ' },
			{ text: 'KilatBot', href: 'https://kilat.host' },
			{ text: ' (also at ' },
			{ text: 'kilatbot.com', href: 'https://kilatbot.com' },
			{
				text: '). A business starts an agent from a template for reports, content, sales follow-up, planning, code, or everyday help, then changes its persona, skills, schedules, and tools. People chat with the agent in the browser or on Telegram. The '
			},
			{ text: 'KilatBot case study', href: '/projects/kilatbot' },
			{
				text: ' covers how it works. He is a Senior Software Engineer at FutureLab, a corporate mentoring and coaching platform for HR and L&D teams in Kuala Lumpur, where he owns cloud infrastructure and deployment pipelines, maintains the Rails platform, and builds AI agents for mentoring-session transcription, summaries, and reporting.'
			}
		]
	},
	{
		question: 'What is KilatBot?',
		answer: [
			{
				text: 'KilatBot is an AI agent service for businesses, also known as KilatHost. Agents remember the work, run schedules, browse with a secure browser the owner can take over, connect to Google Workspace, GitHub, Notion, Airtable, and other apps, publish websites, and use KilatBox, a shared Linux computer for code and video. They ask before risky steps. Agents start on Kilat AI, so a separate model API key is not required, and an owner can add their own provider key instead. There is no self-hosted edition.'
			}
		]
	},
	{
		question: 'Who is KilatBot for?',
		answer: [
			{
				text: 'KilatBot is for business owners and small teams who want agents for day-to-day work without running servers or hiring an engineering team. The Business plan includes 3 agents and up to 5 people, each with their own sign-in. Larger companies can ask for an Enterprise implementation, piloted on one team before it rolls out.'
			}
		]
	},
	{
		question: 'Are KilatBot and KilatHost the same product?',
		answer: [
			{ text: 'Yes. KilatBot is also known as KilatHost. Its home is ' },
			{ text: 'kilat.host', href: 'https://kilat.host' },
			{ text: ', and ' },
			{ text: 'kilatbot.com', href: 'https://kilatbot.com' },
			{ text: ' leads to the same product. It is operated by PT Kilat Inovasi Cerdas.' }
		]
	},
	{
		question: 'What company operates KilatBot?',
		answer: [
			{
				text: 'PT Kilat Inovasi Cerdas, an Indonesian PT Perseorangan based in Bogor. Azmi Muwahid founded KilatBot in 2026 and leads its development through that company. Its NIB is 1910260001491. It is a member of the NVIDIA Inception program, and it is not affiliated with CloudKilat, kilat.bio, KiloBot, or kilat-cloud.com.'
			}
		]
	},
	{
		question: 'How much does KilatBot cost?',
		answer: [
			{
				text: 'Business is Rp 99,000 a month in Indonesia, or US$9 a month elsewhere, and yearly billing saves 20% (Rp 950,000 or US$86 a year). The plan includes 3 agents, up to 5 people, 10 GB of storage, and monthly Kilat AI usage. New accounts can try one agent free for 7 days without a card, while places last. In Indonesia, owners top up by bank transfer or QRIS; elsewhere, plans are paid by card.'
			}
		]
	},
	{
		question: 'Does KilatBot replace ChatGPT?',
		answer: [
			{
				text: 'No. KilatBot works beside an assistant you already use, such as ChatGPT, Claude, or Gemini. The assistant helps you think and write. KilatBot agents keep business work going: they remember it, run schedules, and reply on Telegram. Through KilatBot MCP, Claude, ChatGPT, Codex, or Claude Code can create agents and check their work.'
			}
		]
	},
	{
		question: 'How can I contact Azmi Muwahid?',
		answer: [
			{ text: 'Email him at work at ' },
			{ text: 'azmi@kilat.host', href: 'mailto:azmi@kilat.host' },
			{ text: ', or at ' },
			{ text: 'azmimuwahid@gmail.com', href: 'mailto:azmimuwahid@gmail.com' },
			{ text: '. He is on X as ' },
			{ text: '@azmikaze', href: 'https://x.com/azmikaze' },
			{
				text: ', and on LinkedIn and GitHub. For KilatBot account or billing help, the company lists support@kilat.host. The KilatBot brand account on X is '
			},
			{ text: '@kilatbot', href: 'https://x.com/kilatbot' },
			{ text: '.' }
		]
	},
	{
		question: 'Where is Azmi Muwahid based?',
		answer: [
			{
				text: 'He is based in Indonesia. The company behind KilatBot, PT Kilat Inovasi Cerdas, is based in Bogor, West Java.'
			}
		]
	}
];

export function faqAnswerText(item: FaqItem): string {
	return item.answer.map((part) => part.text).join('');
}

export function faqPageSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqItems.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faqAnswerText(item)
			}
		}))
	};
}
