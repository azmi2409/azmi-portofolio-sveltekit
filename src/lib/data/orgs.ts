import { m } from '#lib/paraglide/messages.js';

/**
 * Every organisation the site names, with its link and small mark. Mention one with
 * `<OrgLink org="futurelab" />` so the logo and link are always the same everywhere.
 * `mark: 'kilat'` draws KilatBot's split-bolt SVG inline so it follows the theme blue.
 */
export interface Org {
	name: string;
	href: string;
	mark?: string | 'kilat' | 'rails' | 'typescript' | 'go';
	/** Hover card: a homepage screenshot (480×300) and one line about the company. */
	preview?: { image: string; line: () => string };
}

export const orgs = {
	futurelab: {
		name: 'FutureLab',
		href: 'https://futurelab.my',
		mark: '/assets/marks/futurelab.webp',
		preview: {
			image: '/assets/previews/futurelab.webp',
			line: () => m.shared_org_futurelab()
		}
	},
	kilatbot: {
		name: 'KilatBot',
		href: 'https://kilatbot.com',
		mark: 'kilat',
		preview: {
			image: '/assets/previews/kilatbot.webp',
			line: () => m.shared_org_kilatbot()
		}
	},
	aiclipper: {
		name: 'AIClipper.video',
		href: 'https://aiclipper.video',
		mark: '/assets/marks/aiclipper.webp',
		preview: {
			image: '/assets/previews/aiclipper.webp',
			line: () => m.shared_org_aiclipper()
		}
	},
	kilatinovasi: { name: 'PT Kilat Inovasi Cerdas', href: 'https://kilatbot.com', mark: 'kilat' },
	automa8e: {
		name: 'Automa8e',
		href: 'https://automa8e.com/sg',
		mark: '/assets/marks/automa8e.webp'
	},
	toptal: { name: 'Toptal', href: 'https://www.toptal.com', mark: '/assets/marks/toptal.webp' },
	turing: { name: 'Turing', href: 'https://www.turing.com', mark: '/assets/marks/turing.webp' },
	ipb: {
		name: 'Institut Pertanian Bogor',
		href: 'https://www.ipb.ac.id',
		mark: '/assets/marks/ipb.webp'
	},
	embreo: { name: 'Embreo', href: 'https://embreo.global', mark: '/assets/marks/embreo.webp' },
	rails: { name: 'Rails', href: 'https://rubyonrails.org', mark: 'rails' },
	typescript: { name: 'TypeScript', href: 'https://www.typescriptlang.org', mark: 'typescript' },
	go: { name: 'Go', href: 'https://go.dev', mark: 'go' }
} satisfies Record<string, Org>;

export type OrgKey = keyof typeof orgs;
