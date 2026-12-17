export const BUSINESS = {
  name: 'Ninja 360 Digital Media',          // public name, NO hyphen
  legalName: 'NINJA-360 DIGITAL MEDIA LLC',  // legal/schema only
  phoneDial: '+18443606465',                 // tel: link + schema (bare digits)
  phoneDisplay: 'Call 844-360-NINJA',        // what humans SEE — the vanity cornerstone
  email: 'info@ninja360.net',
  url: 'https://ninja360.net',
  cityState: 'Gladstone, MO',                // Option B: city/state only, NO street
  tagline: 'We put you on the M.A.P.',
  handle: '@ninja360net',
  areaServed: [
    'Gladstone MO','Kansas City MO','Liberty MO','Parkville MO','Riverside MO',
    'Smithville MO','Lee’s Summit MO','Overland Park KS','Mission KS'
  ],
  sameAs: [
    'https://www.tiktok.com/@ninja360net',
    'https://www.linkedin.com/company/ninja360net',
    'https://www.instagram.com/ninja360net',
    'https://www.youtube.com/@ninja360net',
    'https://www.facebook.com/ninja360net'
  ]
};

// Site navigation, in order. The footer reads it from here; the header (Step 5) still keeps its own
// copy, to be switched over when the shared page layout lands (Step 7).
// /work is a Phase 3 page, so it stays out until it exists.
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/free-audit', label: 'Free Visibility Audit' },
];

export const BRAND = {
  orange: '#FF6A00',
  charcoal: '#31343B',
  fontHead: "'Playfair Display', serif",
  fontBody: "'Poppins', sans-serif",
  fontDisplay: "'Alfa Slab One', serif"
};
