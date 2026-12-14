import { m } from '#lib/paraglide/messages.js';
import { getLocale, localizeHref, type Locale } from '#lib/paraglide/runtime.js';

export function href(path: string, locale: Locale = getLocale()) {
	return localizeHref(path, { locale });
}

export function navigation() {
	return [
		{ name: m.nav_projects(), href: href('/projects') },
		{ name: m.nav_services(), href: href('/services') },
		{ name: m.nav_about(), href: href('/about') },
		{ name: m.nav_blog(), href: href('/blog') },
		{ name: m.nav_faq(), href: href('/faq') },
		{ name: m.nav_contact(), href: href('/contact') }
	];
}
