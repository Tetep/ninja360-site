// JSON-LD builders. Base.astro emits the business node and the BreadcrumbList; pages pass extra blocks
// (Service, FAQPage) through Base's `schema` prop.
//
// The business node is the live site's own (ProfessionalService, @id #org), word for word. Add nothing here that
// the live site does not say. City-level address only. No trademark sign in structured data.
import { BUSINESS } from './consts.ts';

export const ORG_ID = `${BUSINESS.url}/#org`;

type JsonLd = Record<string, unknown>;

export function business(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: BUSINESS.name,
    description: 'Kansas City local-visibility studio. We help local businesses get found and chosen on Google with drone, 360 virtual tours, Matterport, video, and Google Business Profile optimization.',
    url: BUSINESS.url,
    telephone: '+1-844-360-6465',
    areaServed: [
      { '@type': 'City', name: 'Gladstone, MO' },
      { '@type': 'Place', name: 'Kansas City metro (MO/KS)' },
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Gladstone', addressRegion: 'MO', addressCountry: 'US' },
    founder: { '@type': 'Person', name: 'Tim Petet' },
    sameAs: BUSINESS.sameAs,
  };
}

/** One step of a breadcrumb trail. `path` is the site path, e.g. "/about". */
export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList for a page. `trail` is the path after Home, ending at the page itself. */
export function breadcrumbList(trail: Crumb[], site: URL | string = BUSINESS.url): JsonLd {
  const crumbs: Crumb[] = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, site).href,
    })),
  };
}
