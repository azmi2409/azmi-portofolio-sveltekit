/**
 * Every organisation the site names, with its link and small mark. Mention one with
 * `<OrgLink org="futurelab" />` so the logo and link are always the same everywhere.
 * `mark: 'kilat'` draws KilatBot's split-bolt SVG inline so it follows the theme blue.
 */
export interface Org {
	name: string;
	href: string;
	mark?: string | 'kilat';
	/** Hover card: a homepage screenshot (480×300) and one line about the company. */
	preview?: { image: string; line: string };
}

export const orgs = {
	futurelab: {
		name: 'FutureLab',
		href: 'https://futurelab.my',
		mark: '/assets/marks/futurelab.webp',
		preview: {
			image: '/assets/previews/futurelab.webp',
			line: 'Corporate mentoring and coaching platform for HR and L&D teams. Kuala Lumpur.'
		}
	},
	kilatbot: {
		name: 'KilatBot',
		href: 'https://kilat.host',
		mark: 'kilat',
		preview: {
			image: '/assets/previews/kilatbot.webp',
			line: 'AI agents for small business owners. Founded 2026.'
		}
	},
	aiclipper: {
		name: 'AIClipper.video',
		href: 'https://aiclipper.video',
		mark: '/assets/marks/aiclipper.webp',
		preview: {
			image: '/assets/previews/aiclipper.webp',
			line: 'Long recordings in, captioned short clips out.'
		}
	},
	kilatinovasi: { name: 'PT Kilat Inovasi Cerdas', href: 'https://kilat.host', mark: 'kilat' },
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
	embreo: { name: 'Embreo', href: 'https://embreo.global', mark: '/assets/marks/embreo.webp' }
} satisfies Record<string, Org>;

export type OrgKey = keyof typeof orgs;
