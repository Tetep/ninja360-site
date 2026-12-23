# CLAUDE.md — Code-surface anchor for the Ninja-360 Single Source of Truth

This file is read automatically at the start of every Claude Code session in this repo.
It is the **Code leg** of the cross-device SSOT system. The rule for every surface is the
same: **read the source of truth at the start, write it back at the end.**

## The one brain (cloud layer)
Cowork and Code data live locally on each machine and do **not** sync across devices, so the
connective tissue is the **cloud layer** every surface reads from and writes back to:
- **This GitHub repo** — the build kit + canonical docs for `ninja360.net` (travels via git).
- **Google Drive `Ninja-360 Core`** — strategy SSOT `000 - MASTER INDEX`, folder map
  `00 — Drive Organization`, and ops/project hubs (`Ninja-360 — Single Source of Truth.md`).
  These are mid-consolidation per the Move Map record; expect some overlap until then.
- **claude.ai web Project** — chat context, memory, search.

In Claude Code, "read/write the source of truth" means **this repo**: read the docs below at
the start, and commit your changes back at the end.

### Drive `Ninja-360 Core` layout (top-level taxonomy)
The Drive brain is organized into a fixed tier structure (detail + sensitive contents live in
Drive, not this repo):
- `00 — Single Source of Truth.md` (pinned at top)
- `01 — NINJA-360 CORE` — Audit·Pitch·Sales Engine (Agents/Cowork) · Brand & Logo · KPI
  Knowledge Base · Operator Workspace · Audits · Proposals & Templates · Business Plans ·
  Sales & Marketing · Media
- `02 — CLIENTS` · `03 — PERSONAL PROJECTS` · `04 — ARCHIVE` (old versions/dupes, never deleted)
- `844-360-Ninja` — standalone top-level item

> Reorg of Drive itself runs in the Drive web app via the Cowork/web session — the Code and
> connector surfaces are read/create only and cannot move or delete Drive files.

## Start / finish ritual
- **Start:** skim `README.md` (the index), then the doc relevant to the task.
- **Finish:** update the affected doc(s) and commit, so the repo stays the source of truth.

## Where knowledge lives (read these, don't re-derive)
- `README.md` — master index: the three systems, folder map, workflow, brand/NAP rules.
- `BELT-SYSTEM-V3.md` — offer sheet, SOWs, GHL build spec, contract terms (mirror of the Drive
  canonical pack; Drive wins if they differ).
- `GO-LIVE.md` — publish runbook (GHL pages, Cloudflare Worker for `llms.txt`, 301s).
- `EMAIL-FIX.md` — Google Workspace email DNS for `ninja-360.com` (MX/SPF/DKIM/DMARC) +
  current verified DNS state.
- `data/` — `portfolio.json` (work cards), `redirects.csv` (old→new 301 map).
- `seo/` — schema templates, sitemap, image-naming SOP.

## Durable facts (keep consistent everywhere)
- **Two domains, two jobs:** `ninja-360.com` = legacy domain — its old **Wix** site is **not
  live**; the domain is now **email-only** (Google Workspace, DNS on Cloudflare). `ninja360.net`
  = the **live website** (GoHighLevel-hosted, fronted by Cloudflare).
- **Three systems:** GitHub (this repo) · GoHighLevel (hosts the site + funnel) · Cloudflare
  (DNS, 301s, caching, email DNS).
- **Brand/NAP — pick ONE of each:** Public name **Ninja 360 Digital Media** (no hyphen; legal
  entity only is NINJA-360 DIGITAL MEDIA LLC) · Phone **(844) 360-6465** · Site **ninja360.net** ·
  Positioning: local **visibility** system ("get found and chosen on Google"), NOT a
  "virtual tour company."
- **Phone (corrected 2026-11-15):** On anything tappable or machine-read (`tel:` links, schema `telephone`), the destination
  must be `+18443606465` (1-844-360-6465). The visible label may use the vanity form
  “Call 844-360-NINJA” — it dials correctly like 1-800-MATTRESS (the switch routes on the first 10
  digits and drops the extra letter). Advertising and on-screen copy use 844-360-NINJA freely; only
  the underlying `href`/schema value must be the bare digits.
- **ADDRESS POLICY — Option B, service-area posture (Tim, decided 2026-11-14; replaces the
  11/13 hold):** public surfaces carry **Gladstone, MO** only — never a street address or ZIP.
  Footer, `/about` NAP, `llms.txt` and README say "Gladstone, MO"; JSON-LD keeps a PostalAddress
  with locality/region/country only and lists `areaServed` (Gladstone, MO + Kansas City metro).
  If a field truly requires a street (legal / third-party records), flag it to Tim — don't fill
  it here. Inventory: the 2026-11-13 address inventory doc in Drive `_Inbox` (find it by
  searching "address inventory"; its id and title stay out of this repo).
- **Brand orange is `#FF6A00`** — one hex everywhere (charcoal `#31343B`; hover shade `#E65F00`).
  `#FF8D2D`, `#FC7202` and `#FF6203` are retired (locked by Tim 2026-12-08); repo CSS was swept
  to `#FF6A00` on 2026-12-20. **Approved logos = Tim's original ninja mark** in Drive
  `Ninja-360 — Brand Assets` (`1BNJr1St-QYVa-SCX-MBNsnDrAW0Q9UfR`; "Ninja mark (final).png" and
  lockups), the same art the live site uses. The AI-drawn **Brand Kit v2 vector ninja is REJECTED**
  by Tim (2026-12-21): never swap it onto the site or any asset. Old Funko-style logo stays retired.
- **™ rule:** ™ on the NINJA 360 wordmark (nav logo) and on "We put you on the M.A.P.", once per
  page on the first/largest use. © on site, art, photos, video. No ® anywhere yet. No ™ in
  business-name fields or on the mascot/avatar.
- **BBB:** accredited (BBB Midwest Plains) 2026-12-18. Use only the official seal from the BBB login. Official dynamic seal (issued 2026-12-21, profile 0714-1000088875) is in every repo footer and in `components/bbb-seal-sitewide.html` (one-paste GHL footer code). Placement (Tim, 2026-12-23): right under the footer logo; the footer tagline that sat there is removed.
- **Strategy spine (from Drive `000 - MASTER INDEX`):** **M.A.P. System** (Make → Amplify →
  Promote) · micro-niche = **local visibility in Kansas City** (not marketing / SEO /
  photography / drone / virtual-tours) · markets: primary **restaurants & cafés**, secondary
  dental/chiro/wellness, white-whale multi-location chains · product ladder (**Belt System V3**,
  canonical 2026-10-22 — see `BELT-SYSTEM-V3.md`; prices live only in Drive, never in this
  public repo): **Free Visibility Audit → White Belt (6-mo term) → Brown Belt (12-mo term) →
  Black Belt
  "Facilities Ninja" (by invitation only, custom SOW, not sold off the page)**. No
  Chain/Enterprise tier. **No paid ads, no social management** (Rule 48). Frameworks: **KPI 5 Ps
  + StoryBrand SB7** (customer = hero, Ninja-360 = guide).

## Rules
- Nothing in this repo is live; pages are pasted into GoHighLevel to publish.
- The old **Wix** site at `ninja-360.com` is **not live** (domain = email-only); keep the
  `redirects.csv` 301 map so any still-indexed old URLs resolve to `ninja360.net`.
- One H1 per page · every image alt-tagged · WebP < 200KB.
