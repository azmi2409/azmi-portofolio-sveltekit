import { m } from '#lib/paraglide/messages.js';
import { href } from '#lib/i18n.ts';

/** Visible FAQ copy and FAQPage JSON-LD share the same answer parts. */
export interface FaqPart {
	text: string;
	href?: string;
}

export interface FaqItem {
	question: string;
	answer: FaqPart[];
}

export function faqItems(): FaqItem[] {
	return [
		{
			question: m.shared_faq_identity_question(),
			answer: [{ text: m.shared_faq_identity_answer() }]
		},
		{
			question: m.shared_faq_consulting_question(),
			answer: [
				{ text: m.shared_faq_consulting_answer() },
				{ text: m.shared_services(), href: href('/services') },
				{ text: '.' }
			]
		},
		{
			question: m.shared_faq_evidence_question(),
			answer: [
				{ text: m.shared_faq_evidence_start() },
				{ text: m.shared_faq_case_studies(), href: href('/projects') },
				{ text: m.shared_faq_evidence_decisions() },
				{ text: m.shared_faq_github(), href: 'https://github.com/azmi2409' },
				{ text: m.shared_faq_evidence_founder() },
				{ text: m.shared_faq_company_page(), href: 'https://kilatbot.com/about' },
				{ text: '.' }
			]
		},
		{
			question: m.shared_faq_role_question(),
			answer: [
				{ text: m.shared_faq_role_start() },
				{ text: m.shared_faq_kilatbot_case_study(), href: href('/projects/kilatbot') },
				{ text: m.shared_faq_role_tradeoffs() },
				{ text: 'kilatbot.com', href: 'https://kilatbot.com' },
				{ text: m.shared_faq_role_redirect() }
			]
		},
		{
			question: m.shared_faq_automation_question(),
			answer: [
				{ text: m.shared_faq_automation_answer() },
				{ text: m.shared_faq_tradeoffs(), href: href('/projects/kilatbot') },
				{ text: '.' }
			]
		},
		{
			question: m.shared_faq_inquiry_question(),
			answer: [
				{ text: m.shared_faq_inquiry_start() },
				{ text: m.shared_faq_contact_page(), href: href('/contact') },
				{ text: m.shared_faq_inquiry_end() }
			]
		},
		{
			question: m.shared_faq_contact_question(),
			answer: [
				{ text: m.shared_faq_email() },
				{ text: 'azmi@kilat.host', href: 'mailto:azmi@kilat.host' },
				{ text: m.shared_faq_contact_or() },
				{ text: m.shared_faq_contact_page(), href: href('/contact') },
				{ text: m.shared_faq_contact_support() },
				{ text: m.shared_faq_support_contact(), href: 'https://kilatbot.com/contact' },
				{ text: '.' }
			]
		}
	];
}

export function faqAnswerText(item: FaqItem): string {
	return item.answer.map((part) => part.text).join('');
}

export function faqPageSchema() {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqItems().map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faqAnswerText(item)
			}
		}))
	};
}
