import { assertInternalLinks, pathFor, type RouteId } from './routes';
import notFound from '../data/en/404.json';
import about from '../data/en/about.json';
import contact from '../data/en/contact.json';
import forms from '../data/en/forms.json';
import home from '../data/en/home.json';
import legal from '../data/en/legal.json';
import navigation from '../data/en/navigation.json';
import seo from '../data/en/seo.json';
import services from '../data/en/services.json';
import site from '../data/en/site.json';

export const locale = 'en' as const;

export const copy = {
	notFound,
	about,
	contact,
	forms,
	home,
	legal,
	navigation,
	seo,
	services,
	site,
};

export function localePath(id: RouteId): string {
	return pathFor(id, locale);
}

assertInternalLinks(copy);
