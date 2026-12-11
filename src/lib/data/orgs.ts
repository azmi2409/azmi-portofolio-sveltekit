/**
 * Every organisation the site names, with its link and small mark. Mention one with
 * `<OrgLink org="futurelab" />` so the logo and link are always the same everywhere.
 * `mark: 'kilat'` draws KilatBot's split-bolt SVG inline so it follows the theme blue.
 */
export interface Org {
	name: string;
	href: string;
	mark?: string | 'kilat';
}

export const orgs = {
	futurelab: {
		name: 'FutureLab',
		href: 'https://futurelab.my',
		mark: '/assets/marks/futurelab.webp'
	},
	kilatbot: { name: 'KilatBot', href: 'https://kilat.host', mark: 'kilat' },
	aiclipper: {
		name: 'AIClipper.video',
		href: 'https://aiclipper.video',
		mark: '/assets/marks/aiclipper.webp'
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
