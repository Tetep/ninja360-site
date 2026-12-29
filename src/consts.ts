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
    'https://www.facebook.com/ninja360net',
    'https://www.instagram.com/ninja360net',
    'https://www.youtube.com/@ninja360net',
    'https://www.tiktok.com/@ninja360net',
    'https://www.linkedin.com/company/ninja360/'
  ]
};

// Site navigation, in the live site's order, shared by the header and the footer.
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
const SOCIAL_NAMES = ['Facebook', 'Instagram', 'YouTube', 'TikTok', 'LinkedIn'];
export const SOCIAL = BUSINESS.sameAs.map((href, i) => ({ href, label: SOCIAL_NAMES[i] }));
// The one call-to-action: the header shows it as the orange "Free Audit" button, the footer as a link.
export const AUDIT_CTA = { href: '/free-audit', label: 'Free Visibility Audit' };

// Book-a-call: the strategy-session calendar the live /schools page uses since 12/18 (GHL widget).
// One place to change it if the calendar moves.
export const BOOK_CALL = { href: 'https://links.ninja360.net/widget/bookings/ninja360-strategy', label: 'Book a call' };

export const BRAND = {
  orange: '#FF6A00',
  charcoal: '#31343B',
  fontHead: "'Playfair Display', serif",
  fontBody: "'Poppins', sans-serif",
  fontDisplay: "'Alfa Slab One', serif"
};
