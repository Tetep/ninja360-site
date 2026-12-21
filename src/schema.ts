// JSON-LD builders (Phase 1 Step 7). Base.astro emits the Organization, LocalBusiness and
// BreadcrumbList blocks; pages pass extra blocks (Service, FAQPage) through Base's `schema` prop.
//
// Option B: no PostalAddress anywhere. Location is areaServed only.
// The name in schema is always BUSINESS.name ("Ninja 360 Digital Media"): no ™ in structured data.
import { BUSINESS } from './consts.ts';

export const ORG_ID = `${BUSINESS.url}/#organization`;
export const LOCAL_ID = `${BUSINESS.url}/#localbusiness`;

type JsonLd = Record<string, unknown>;

export function organization(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: BUSINESS.url,
    telephone: BUSINESS.phoneDial,
    email: BUSINESS.email,
    sameAs: BUSINESS.sameAs,
  };
}

export function localBusiness(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': LOCAL_ID,
    name: BUSINESS.name,
    url: BUSINESS.url,
    telephone: BUSINESS.phoneDial,
    areaServed: BUSINESS.areaServed, // Option B: areaServed, NOT a PostalAddress street
    openingHours: 'Mo-Fr 09:00-17:00',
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

/** The kit's three service types for /services (wired in on that page in Step 8). */
export const SERVICE_TYPES = ['Drone service', '360 virtual tour', 'Matterport 3D'] as const;

/** One Service block per type, provided by the Organization, over the same area as LocalBusiness. */
export function services(): JsonLd[] {
  return SERVICE_TYPES.map((type) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: type,
    serviceType: type,
    areaServed: BUSINESS.areaServed,
    provider: { '@id': ORG_ID },
  }));
}
