# GHL paste kit — 2026-12-21

Everything here is ready to paste. Work top to bottom, in GoHighLevel → Sites → Websites → ninja360.net. It closes out the 2026-12-20 live review. The BBB seal item was dropped by Tim on 2026-12-21.

## 1. Upload the v2 art to GHL Media (one time)

Upload these to GHL Media Library. Kit files are in Drive "N360 Brand Kit v2" (`1Hu4lxumj1UTL_DroebZuzsnc1KJzzvNZ`) and in project files `brand-kit-v2/`.

| Upload | Replaces (retired bad-hand art) | Where it's used |
|---|---|---|
| `assets/brand-v2/N360_OG-Share_1200x630_v2.jpg` (this repo) | `ninja360-preview-1200x630.jpg` | Every page → Page Settings → SEO → Social image (17 pages) |
| `02_Logos/N360_Lockup-Call_1400w_v2.png` | `transparent-ninja-banner-with-map-pin.png` | Banner image: home, free-audit, real-estate, restaurants, schools, wellness-and-chiropractic, work |
| `02_Logos/N360_Lockup-Primary-TM_1400w_v2.png` | `ninja360-logo-main-transparent.png` | Logo image: home, real-estate, restaurants, schools, wellness-and-chiropractic, work |
| `05_Web/N360_Favicon_512x512_v2.png` | current favicon (uploaded Mar 2026) | Site Settings → Favicon |

When you swap each image, give it this alt text:
- Banner: `Ninja 360 Digital Media. Call 844-360-NINJA. We put you on the M.A.P.`
- Logo: `Ninja 360 Digital Media logo`

## 2. Site-wide Head schema (fixes the Kansas City address, old handles and self-review stars)

Go to Site Settings → Custom Code → Head, or each page's Head if that's where it lives.
- **Delete** the old `ProfessionalService` block: the one with `"addressLocality": "Kansas City"` and `aggregateRating` / "Caleb Petet".
- **Paste** the "EVERY PAGE (site-wide)" block from `seo/HEAD-SCHEMA.md` in its place.

Check it afterwards: view-source on any page should show `"addressLocality":"Gladstone"` and `@ninja360net`.

## 3. Global CSS

Site Settings → Custom CSS: replace the contents with `styles/ninja360.css` from this repo. This drops `#FF8D2D` / `#E67A1C`; brand orange becomes `#FF6A00` only.

## 4. Re-paste these page bodies (Custom Code element)

| Page | File | Why |
|---|---|---|
| /about | `pages/about.html` | The live page is an old paste with 5 broken placeholder images (`YOUR-GHL-HEADSHOT-URL`, `REPLACE-GHL-URL-…`) |
| /services | `pages/services.html` | Removes the live "REPLACE - e.g. Kansas City [Landmark Name]" schema |
| Every page with the dark top nav | its `pages/*.html` | The nav now reads NINJA 360™ (™ once per page), and the social links are @ninja360net |

## 5. Home page (native GHL elements)

- The M.A.P. step headings ("We put you on the", "M.A.P.", "01 -Make", "We Make Your Business Look Its Best!", "02 -Amplify", "Get You Showing Up on Google", "03 - Promote", "Get You Visible & Top of search", and the two empty ones) are all set as **H1**. Change them to **H2**, and the sub-lines to **H3**. Keep the hero line "If your business isn't showing up on Google search, you're losing customers." as the only H1.
- Change the first "We put you on the M.A.P." to **"We put you on the M.A.P.™"**.

## 6. Privacy Policy and Terms of Service (native GHL text)

The rule: the public name is "Ninja 360 Digital Media", and the hyphen only appears in the legal entity name.

**Privacy Policy**
- SEO title: `Privacy Policy | Ninja 360 Digital Media`
- "This Privacy Policy describes how **Ninja-360** …" → `NINJA-360 DIGITAL MEDIA LLC (“Ninja 360 Digital Media”)`
- "Business Name: **Ninja-360**" → `NINJA-360 DIGITAL MEDIA LLC`
- Footer: `© 2026 Ninja 360 Digital Media. All rights reserved.`

**Terms of Service**
- SEO title: `Terms of Service | Ninja 360 Digital Media`
- "…between you … and **Ninja-360** (“Company,” …)" → `NINJA-360 DIGITAL MEDIA LLC (“Ninja 360 Digital Media,” “Company,” …)`
- "**Ninja-360** provides local visibility services…" → `Ninja 360 Digital Media provides local visibility services…`
- Footer: `© 2026 Ninja 360 Digital Media. All rights reserved.`

## 7. Meta descriptions (Page Settings → SEO → Description)

| Page | Description |
|---|---|
| /contact | `Contact Ninja 360 Digital Media in Gladstone, MO. Call 844-360-NINJA or send a note. Serving the Kansas City metro with drone, 360 tours and Google visibility.` |
| /free-audit | `Get a free visibility audit. See how your Kansas City business shows up on Google and what it takes to get found and chosen. Takes 30 seconds.` |
| /how-it-works | `The M.A.P. System: Make the right visuals, Amplify them on Google, Promote to stay on top. How Ninja 360 gets Kansas City businesses found and chosen.` |

## 8. Canonical URL (Page Settings → SEO, every page)

Set the canonical to the page's own clean URL, for example `https://ninja360.net/restaurants`. The full list is in `seo/sitemap.xml`. Right now no page has a canonical tag.

## 9. Contact, Free Audit, Pricing

These pages use a different nav (it has "Portfolio", which 301s to /work) and have no footer.
- Add the site footer section, so they show ©, Gladstone, MO, the phone and the email.
- Change the nav item "Portfolio" to "Work" (`/work`).
