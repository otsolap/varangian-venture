import {
	assertInternalLinks,
	localizeHref,
	pathFor,
	type Locale,
	type RouteId,
} from './routes';
import enNotFound from '../data/en/404.json';
import enAbout from '../data/en/about.json';
import enContact from '../data/en/contact.json';
import enForms from '../data/en/forms.json';
import enHome from '../data/en/home.json';
import enLabels from '../data/en/labels.json';
import enLegal from '../data/en/legal.json';
import enNavigation from '../data/en/navigation.json';
import enSeo from '../data/en/seo.json';
import enServices from '../data/en/services.json';
import enSite from '../data/en/site.json';
import fiNotFound from '../data/fi/404.json';
import fiAbout from '../data/fi/about.json';
import fiContact from '../data/fi/contact.json';
import fiForms from '../data/fi/forms.json';
import fiHome from '../data/fi/home.json';
import fiLabels from '../data/fi/labels.json';
import fiLegal from '../data/fi/legal.json';
import fiNavigation from '../data/fi/navigation.json';
import fiSeo from '../data/fi/seo.json';
import fiServices from '../data/fi/services.json';
import fiSite from '../data/fi/site.json';

type Catalog = {
	notFound: typeof enNotFound;
	about: typeof enAbout;
	contact: typeof enContact;
	forms: typeof enForms;
	home: typeof enHome;
	labels: typeof enLabels;
	legal: typeof enLegal;
	navigation: typeof enNavigation;
	seo: typeof enSeo;
	services: typeof enServices;
	site: typeof enSite;
};

const catalogs: Record<Locale, Catalog> = {
	en: {
		notFound: enNotFound,
		about: enAbout,
		contact: enContact,
		forms: enForms,
		home: enHome,
		labels: enLabels,
		legal: enLegal,
		navigation: enNavigation,
		seo: enSeo,
		services: enServices,
		site: enSite,
	},
	fi: {
		notFound: fiNotFound,
		about: fiAbout,
		contact: fiContact,
		forms: fiForms,
		home: fiHome,
		labels: fiLabels,
		legal: fiLegal,
		navigation: fiNavigation,
		seo: fiSeo,
		services: fiServices,
		site: fiSite,
	},
};

function readLocale(): Locale {
	return process.env.SITE_LOCALE === 'fi' ? 'fi' : 'en';
}

function localizeLinks<T>(value: T, locale: Locale): T {
	if (Array.isArray(value)) {
		return value.map((item) => localizeLinks(item, locale)) as T;
	}

	if (value && typeof value === 'object') {
		const output: Record<string, unknown> = {};

		for (const [key, child] of Object.entries(value)) {
			output[key] =
				key === 'href' && typeof child === 'string'
					? localizeHref(child, locale)
					: localizeLinks(child, locale);
		}

		return output as T;
	}

	return value;
}

export const locale = readLocale();

const raw = catalogs[locale];

assertInternalLinks(raw);

export const copy = localizeLinks(raw, locale);

export function localePath(id: RouteId): string {
	return pathFor(id, locale);
}
