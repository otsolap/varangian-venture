import routes from '../data/routes.json';

export type Locale = keyof (typeof routes)['home'];
export type RouteId = keyof typeof routes;

const allowedPaths = new Set(
	Object.values(routes).flatMap((paths) => Object.values(paths)),
);

const pathIds = new Map<string, RouteId>(
	(Object.entries(routes) as [RouteId, (typeof routes)[RouteId]][]).flatMap(
		([id, paths]) =>
			Object.values(paths).map((path) => [path, id] as [string, RouteId]),
	),
);

export function pathFor(id: RouteId, locale: Locale): string {
	return routes[id][locale];
}

export function localizeHref(href: string, locale: Locale): string {
	const id = pathIds.get(href);
	if (!id) return href;
	return routes[id][locale];
}

function collectHrefs(value: unknown, found: string[]): void {
	if (Array.isArray(value)) {
		for (const item of value) collectHrefs(item, found);
		return;
	}

	if (!value || typeof value !== 'object') return;

	for (const [key, child] of Object.entries(value)) {
		if (key === 'href' && typeof child === 'string') {
			found.push(child);
			continue;
		}

		collectHrefs(child, found);
	}
}

export function assertInternalLinks(value: unknown): void {
	const hrefs: string[] = [];
	collectHrefs(value, hrefs);

	for (const href of hrefs) {
		if (allowedPaths.has(href)) continue;
		if (href.startsWith('mailto:')) continue;
		if (href.startsWith('http://') || href.startsWith('https://')) continue;

		throw new Error(`Unknown internal link: ${href}`);
	}
}
