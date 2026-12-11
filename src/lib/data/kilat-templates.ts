/**
 * KilatBot's six starting templates, as published on kilat.host (checked 11 Dec 2026).
 * `dayOne` is the template's published first task; `slug` is its sign-up preset.
 * `words` drive the "type a task" demo on the home page: plain keyword matching, no model call.
 */
export interface KilatTemplate {
	name: string;
	slug: string;
	dayOne: string;
	then: string;
	words: string[];
}

export const kilatTemplates: KilatTemplate[] = [
	{
		name: 'Operations Reporter',
		slug: 'laporan-ops',
		dayOne: 'A report from one sales file.',
		then: 'The same totals and flags on each new CSV.',
		words: [
			'report',
			'sales',
			'csv',
			'summar',
			'total',
			'stock',
			'numbers',
			'week',
			'spreadsheet',
			'order'
		]
	},
	{
		name: 'Social Media Planner',
		slug: 'konten-sosmed',
		dayOne: 'Three captions for one product.',
		then: 'Next week’s plan, listings and video scripts. You post.',
		words: [
			'post',
			'caption',
			'social',
			'instagram',
			'content',
			'plan posts',
			'tiktok',
			'video',
			'listing',
			'marketing'
		]
	},
	{
		name: 'Sales Follow-up',
		slug: 'follow-up-penjualan',
		dayOne: 'A quote draft for one lead.',
		then: 'A morning list of follow-ups due. You send.',
		words: ['follow', 'quote', 'lead', 'customer', 'reply', 'client', 'deal', 'invoice', 'price']
	},
	{
		name: 'Chief of Staff',
		slug: 'chief-of-staff',
		dayOne: 'One goal turned into a seven-day plan.',
		then: 'A morning brief you control.',
		words: ['goal', 'plan', 'brief', 'week', 'priorit', 'target', 'okr', 'strategy', 'morning']
	},
	{
		name: 'Coder',
		slug: 'coder',
		dayOne: 'One landing page draft or script.',
		then: 'The revisions you ask for. It asks before anything goes public.',
		words: ['build', 'website', 'landing', 'page', 'code', 'script', 'app', 'site', 'bug', 'api']
	},
	{
		name: 'General Assistant',
		slug: 'asisten-umum',
		dayOne: 'Notes turned into action items.',
		then: 'A weekly review, plans and drafts.',
		words: ['note', 'meeting', 'call', 'email', 'draft', 'prepare', 'todo', 'remind', 'help']
	}
];

/** Best template for free text; General Assistant when nothing matches. */
export function matchTemplate(task: string): KilatTemplate {
	const text = task.toLowerCase();
	let best = kilatTemplates[kilatTemplates.length - 1];
	let bestScore = 0;
	for (const template of kilatTemplates) {
		const score = template.words.reduce((sum, word) => sum + (text.includes(word) ? 1 : 0), 0);
		if (score > bestScore) {
			best = template;
			bestScore = score;
		}
	}
	return best;
}

export const signUpUrl = (slug: string) => `https://kilat.host/users/sign_up?template=${slug}`;
