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
				text: 'Azmi Muwahid is a full-stack engineer based in Indonesia, a Senior Software Engineer at FutureLab, and the founder of KilatBot through PT Kilat Inovasi Cerdas. His work spans Ruby on Rails, cloud infrastructure, AI agents, and business process automation.'
			}
		]
	},
	{
		question: 'What consulting work does Azmi offer?',
		answer: [
			{
				text: 'He helps teams with AI workflow automation, Rails applications, and cloud infrastructure. For the consulting scope and how to discuss a project, see '
			},
			{ text: 'services', href: '/services' },
			{ text: '.' }
		]
	},
	{
		question: 'Where can I see evidence of his work?',
		answer: [
			{ text: 'Start with the ' },
			{ text: 'project case studies', href: '/projects' },
			{ text: ' for ownership, engineering decisions, and constraints, or review his ' },
			{ text: 'public GitHub repositories', href: 'https://github.com/azmi2409' },
			{ text: '. KilatBot also identifies him as its founder on its ' },
			{ text: 'public company page', href: 'https://kilat.host/about' },
			{ text: '.' }
		]
	},
	{
		question: 'What is his role in KilatBot?',
		answer: [
			{
				text: 'Azmi founded KilatBot and leads its development through PT Kilat Inovasi Cerdas. KilatBot is a managed AI agent service for businesses, with web and Telegram chat. The '
			},
			{ text: 'KilatBot case study', href: '/projects/kilatbot' },
			{
				text: ' covers his engineering work and the tradeoffs between managed infrastructure, agent autonomy, and owner control. Current product details live at '
			},
			{ text: 'kilat.host', href: 'https://kilat.host' },
			{ text: '; kilatbot.com redirects there.' }
		]
	},
	{
		question: 'How does he approach AI automation?',
		answer: [
			{
				text: 'The KilatBot case study shows the approach: keep context across tasks, connect tools with explicit permissions, and leave risky actions subject to owner approval. Managed execution reduces server administration, but model costs, capacity, and human review still matter. Read the '
			},
			{ text: 'engineering tradeoffs', href: '/projects/kilatbot' },
			{ text: '.' }
		]
	},
	{
		question: 'What should I include when asking about consulting?',
		answer: [
			{
				text: 'Describe the workflow or application, the problem you want to solve, your current stack, and any timing or budget constraints. Use the '
			},
			{ text: 'contact page', href: '/contact' },
			{
				text: ' to start the conversation. Do not send passwords, API keys, or confidential customer data.'
			}
		]
	},
	{
		question: 'How can I contact Azmi Muwahid?',
		answer: [
			{ text: 'Email ' },
			{ text: 'azmi@kilat.host', href: 'mailto:azmi@kilat.host' },
			{ text: ' or use the ' },
			{ text: 'contact page', href: '/contact' },
			{ text: '. For KilatBot account or billing questions, use the product’s ' },
			{ text: 'support contact', href: 'https://kilat.host/contact' },
			{ text: '.' }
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
