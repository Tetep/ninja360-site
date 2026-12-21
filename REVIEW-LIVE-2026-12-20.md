# ninja360.net live review — 2026-12-20

I crawled all 17 sitemap pages, plus privacy, terms and llms.txt, and checked them against the locked brand rules (orange #FF6A00, the ™ rule, Gladstone for NAP and Kansas City for marketing, Brand Kit v2 logos, BBB). All internal links return 200.

**Status 2026-12-21:** [PR #31](https://github.com/Tetep/ninja360-site/pull/31) is merged and llms.txt is live. Everything left is in `GHL-PASTE-KIT-2026-12-21.md`, ready to paste.

## P1: Tim does these in GHL (they need the builder or a media upload)
1. **Every logo on the site is a retired bad-hand version** (thumb with blob fingers):
   - The OG/social share image `ninja360-preview-1200x630.jpg` is on all 17 pages.
   - The call banner `transparent-ninja-banner-with-map-pin.png` is on home, free-audit, real-estate, restaurants, schools, wellness and work.
   - `ninja360-logo-main-transparent.png` is on home, real-estate, restaurants, schools, wellness and work.
   - Replace them with Brand Kit v2: banner → `02_Logos/N360_Lockup-Call_1400w_v2.png`, square logo → `02_Logos/N360_Lockup-Primary-TM_1400w_v2.png`, OG image → a 1200x630 made from the Primary-TM lockup (not in the kit yet).
2. **Favicon** is a file uploaded in March 2026 (it predates v2). Swap in `05_Web/N360_Favicon_512x512_v2.png` under GHL Site Settings → Favicon.
3. **Schema address says Kansas City** on 12 pages (ProfessionalService `addressLocality`). The NAP rule says Gladstone. The repo's `seo/HEAD-SCHEMA.md` is already correct. Re-paste its site-wide block into GHL Head.
4. **About page is stale.** Live it shows broken images (`YOUR-GHL-HEADSHOT-URL` and four `REPLACE-GHL-URL-…` badges). The repo version (with Pavan) was never pasted. Re-paste `pages/about.html`.
5. **No ™ anywhere on the live site**, so the trademark specimen isn't ready. Re-pasting the nav from the PR adds NINJA 360™. Also add ™ to the first "We put you on the M.A.P." on home (that's a GHL native heading).
6. ~~BBB seal on the site~~ Dropped by Tim 2026-12-21.

## P2
7. **Retired social handles** are in schema sameAs on 14 pages and in llms.txt: `@ninja360vr` (YouTube returns 404), `KCNinja360`, `kcninja360` and `ninja360digitalma`. The PR fixes them. Re-paste the pages and Head schema.
8. **Placeholder schema** ships live on /services (a VideoObject named "REPLACE - e.g. Kansas City [Landmark Name]…"). The PR removes it. Re-paste services.
9. **Off-brand oranges in live CSS:** #FF8D2D (68 hits), #E67A1C, #FF7F26 and #F97316 alongside #FF6A00. The repo CSS is swept in the PR. Re-paste the global CSS (`styles/ninja360.css`) into GHL Site CSS.
10. **Home has 11 H1s** (the GHL native M.A.P. headings). The rule is one per page. Change the M.A.P. step headings to H2/H3 in the builder.
11. **Privacy and Terms use "Ninja-360"** as the brand name, with "© 2026 Ninja-360". The rule is "Ninja 360 Digital Media", with the hyphen only in "NINJA-360 DIGITAL MEDIA LLC". These pages are GHL-only, not in the repo.
12. **Contact, Free Audit and Pricing have no footer** (no ©, no Gladstone NAP). Contact also uses a different nav (with "Portfolio", which 301s to /work) and shows no email or city.
13. **No canonical tags** on any page. Set a canonical URL in each GHL page's SEO settings.

## P3
14. **Home schema has a 4.9 aggregateRating with hand-entered reviews**, including one from "Caleb Petet". Google ignores self-served LocalBusiness review stars, and a review from someone with the same surname is a risk under the FTC fake-review rule if he's family. Suggest removing the aggregateRating and review blocks.
15. The /contact, /free-audit and /how-it-works pages have no meta description.

## Checked and clean
- Orange #FF6A00 is the main brand color site-wide; #FC7202 and #FF6203 are not used.
- Phone: tel: links are +18443606465 and the visible text is 844-360-NINJA / (844) 360-6465.
- City: the footer says "Gladstone, MO" and the marketing copy says Kansas City.
- No ® anywhere.
- No ™ in business-name fields.

## Couldn't check from here
- The header logo and favicon pixels (the GHL media host is blocked from this workspace).
- Whether the @ninja360net social profiles resolve (social sites are blocked). The live footer already links to them.
