# GHL paste kit — 2026-12-21

Everything here is ready to paste. Work top to bottom, in GoHighLevel → Sites → Websites → ninja360.net. It closes out the 2026-12-20 live review. Tim dropped the BBB seal item and the logo swap (v2 ninja rejected) on 2026-12-21.

## 1. Logos: no change

Tim's original ninja mark (Drive "Ninja-360 — Brand Assets") is the approved logo, and the live site already uses it. The v2 vector ninja was rejected on 2026-12-21. Leave the current logos, share image and favicon as they are.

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

## 10. BBB Accredited seal in the footer (added 2026-12-21, official seal from BBB)
**Placement changed 2026-12-23 (Tim): the seal sits right under the footer logo, and the tagline that was under the logo is gone.** **Live on ninja360.net 2026-12-23:** the browser session pasted the V02 code and Tim confirmed the footer is working. The Explore, Contact and Follow columns and the © line stay as they are.
Fastest: one paste covers every page. GHL → Sites → Websites → ninja360.net → Settings → Tracking Code → **Footer code** → replace the earlier seal script (V01, seal above the © line) with the whole of `components/bbb-seal-sitewide.html` (V02) → Save → Publish. On every page that has a footer it hides the tagline and puts the seal under the logo. Leave any other code in that box alone.
Long way (same result, no script): when you re-paste any page body, the repo copy already has the seal block (`<div class="nf-bbb">`) under the logo and no tagline.
Seal HTML (exact, from BBB): profile 0714-1000088875, image seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png. Do not edit it.

### Section 10 corrections from the live check (browser session, 2026-12-23)
- The site lives under GHL → Sites → **Funnels**, not Websites (the Websites list is empty). The seal code sits in the **Body tracking code** box in the funnel's settings; saving it is live at once, there is no separate publish.
- /contact, /free-audit and /pricing **do** have a footer on the live site, and the seal shows there too. Earlier notes said they had none.
- /services uses the newer logo footer (`nx-foot`), like Home. Only /about still had the older footer (`nf-foot`) before section 11.
- The settings code loads late: the tagline can show, with no seal, for 6 to 10 seconds before the swap. The cure is the long way above: a footer with the seal built in on each page. `dist/footer.html` is that footer; /about gets it in section 11. Other pages get it whenever their footer element is next re-pasted.

## 11. New About page (V01, approved by Tim 2026-12-23)
The live /about page is one Custom JS/HTML element. Replace all of its code with `dist/about.html`: shared header + new body (`#nab`) + shared footer with the seal built in, in one file. Back up the old code first.
- SEO title: `About Tim Petet | Ninja 360 Digital Media`
- SEO description: `Missouri born and proud KC native Tim Petet came up in tech and websites. Now he helps local businesses get found on Google. Call 844-360-NINJA.`
- Photos are served from this repo (`assets/img/about/`, pinned links in the code) so the page could go live in one paste. Follow-up: upload them to the GHL media library and swap the 11 addresses.
- The BBB seal is not repeated in the page body (Tim's call); it is in the footer.
- Check after pasting: the Western Auto video plays muted behind the headline with no YouTube buttons (if not, delete the `<iframe class="hero-yt" ...>` line and the still photo shows); the VinSolutions, ScriptPro, Google Maps and /work links open; no sideways scroll on a phone.
- Stand-ins Tim accepted for now: the trail link is a Google Maps search; the pin map is drawn (do not swap in the Vault map); clearance reads "DoD security clearance".
- The old page is kept at `pages/_archive/about_three-philosophies_pre-2026-12-23.html`.
