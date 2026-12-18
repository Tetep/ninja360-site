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

// Site navigation, in order, shared by the header and the footer.
// /work is a Phase 3 page, so it stays out until it exists.
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
// The one call-to-action: the header shows it as the orange button, the footer as its last link.
export const AUDIT_CTA = { href: '/free-audit', label: 'Free Visibility Audit' };

// Book-a-call: the 30-minute booking calendar the audit confirmation email already uses (GHL widget).
// One place to change it if the calendar moves.
export const BOOK_CALL = { href: 'https://links.ninja360.net/widget/booking/UFXx63AO1Q3X2j0UAXSd', label: 'Book a call' };

export const BRAND = {
  orange: '#FF6A00',
  charcoal: '#31343B',
  fontHead: "'Playfair Display', serif",
  fontBody: "'Poppins', sans-serif",
  fontDisplay: "'Alfa Slab One', serif"
};
