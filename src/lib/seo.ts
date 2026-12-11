/** Canonical origin and JSON-LD node ids shared by every page, so all references resolve to one entity. */
export const SITE = 'https://azmi.web.id';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;
/** kilat.host publishes this Organization node; reusing its id joins both sites' graphs. */
export const KILAT_ORG_ID = 'https://kilat.host/#organization';

export const personRef = { '@id': PERSON_ID };

/** Default 1200×630 share card for pages without their own image. */
export const shareCard = {
	url: `${SITE}/og.jpg`,
	width: 1200,
	height: 630,
	alt: 'Azmi Muwahid, AI & automation consultant in Jakarta. Senior Software Engineer at FutureLab and founder of KilatBot.'
};
