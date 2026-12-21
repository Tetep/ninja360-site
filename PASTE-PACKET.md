# Ninja360.net - GHL Paste Packet
Publish order, top to bottom. For **each** page in GHL:
1. Funnel step -> set the **path/slug** shown.
2. Add a **Custom JS/HTML** element -> paste the code block.
3. Set the **SEO Title** + **Meta description** in the step's SEO settings.
4. **Uncheck Header and Footer** in the step settings (our nav/footer is in the code).
5. Publish, then verify.
> Slugs use nested paths like `/work/restaurants`. If GHL rejects the slash, use the flat form `work-restaurants` **and** update that row's 301 target to match.
> Do all 301s LAST, after all 15 are live and verified. The old Wix site at ninja-360.com is not live; the 301s just catch any still-indexed old URLs.

---

## 1. Home
- **Slug / path:** `/`  _(flat fallback: ``)_
- **SEO Title:** Get Found on Google in Kansas City | Ninja-360 Local Visibility
- **Meta description:** Ninja-360 puts Kansas City businesses on the map - better visuals, a stronger Google presence, and a system that keeps you chosen. Start with a free visibility audit.
- **301:** ninja-360.com/  ->  /

**Paste this into the Custom JS/HTML element:**

```html
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>
<!-- HOME  -  paste into a GHL Custom Code block on the home step.
     KEEP your existing GHL nav at the top, your native AUDIT FORM section
     (#section-JXWJCHUYEK), and your footer. This replaces the middle content
     sections only. StoryBrand: customer = hero, Ninja-360 = guide.
     Brand palette: charcoal #31343B + orange #FF6A00 (from ninja-360.com).
     GHL PAGE SEO:
       Title: Get Found on Google in Kansas City | Ninja-360 Local Visibility
       Meta:  Ninja-360 puts Kansas City businesses on the map - better visuals,
              a stronger Google presence, and a system that keeps you chosen.
              Start with a free visibility audit. -->

<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:84px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(30px,5.5vw,50px);line-height:1.06;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,34px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:680px}
.n-sub{color:var(--n-muted);max-width:720px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-btn-ghost{display:inline-block;border:2px solid #fff;color:#fff;font-weight:700;padding:12px 24px;border-radius:8px;text-decoration:none;margin-left:10px}
.map-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:28px}
.map-card{background:#fff;border:1px solid var(--n-line);border-radius:12px;padding:24px;text-align:center}
.map-card img{display:block;width:104px;height:104px;object-fit:contain;margin:0 auto 10px}
.map-step{font-size:12px;font-weight:800;color:var(--n-red);text-transform:uppercase;letter-spacing:.06em}
.map-card h3{font-size:19px;margin:4px 0 8px}
.map-belt{display:inline-block;margin-top:12px;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--n-muted);border:1px solid var(--n-line);border-radius:20px;padding:3px 10px}
</style>
<!-- TODO: the home block above is TRUNCATED (CSS cuts off mid .map-belt; Hero + M.A.P.
     cards never made it into the repo). Export the live GHL custom-code blocks and
     complete it. See punch list B-1 (2026-10-23). -->

<!-- TRUSTED BY  -  live section order as of 2026-10-23: Trusted By sits ABOVE Reviews.
     Full strip HTML + 12-logo update script: trusted-by-update-script-V01.md
     (GHL custom-code element id custom-code-EKLCwSP79t).
     Sub-line copy is now: "Kansas City businesses we work with." -->

<!-- REVIEWS  -  paste into a GHL Custom Code block directly BELOW the Trusted By strip.
     LIVE 2026-11-27: the free Zyene embed was replaced with the GHL Reputation review widget
     (location cCPr3A6gnc4ihe1G44w5; GHL Custom HTML block oqBe1PvcQm, section class n360-rev).
     LIVE 2026-12-11: the look changed to "Review Template 3" (orange background, white masonry
     cards, Load More). The embed URL carries only the location id, so it always shows whichever
     saved widget is DEFAULT in GHL Reputation > Widgets. To change the look, set a different
     widget as Default there; no re-paste needed. The old "Untitled" list widget is still saved.
     The embed code lives in GHL, not here; keep that
     embed where {{GHL_REPUTATION_WIDGET_EMBED}} is. Headline is the one word "Reviews";
     no eyebrow above it (two stacked labels said the same thing). -->
<style>
.rv{background:#31343B;color:#fff;padding:56px 0}
.rv-in{max-width:1080px;margin:0 auto;padding:0 22px}
.rv-h{font-size:clamp(26px,3.4vw,38px);font-weight:800;margin:0 0 6px;letter-spacing:-.01em}
.rv-sub{color:#d4d7dd;font-size:16px;max-width:620px;margin:0 0 26px}
.rv-widget{max-width:780px;margin:0 auto}
</style>
<section class="rv" aria-label="Google reviews">
  <div class="rv-in">
    <h2 class="rv-h">Reviews</h2>
    <p class="rv-sub">5.0 on Google from the Kansas City businesses we work with.</p>
    <div class="rv-widget">
      {{GHL_REPUTATION_WIDGET_EMBED}}
    </div>
  </div>
</section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 2. How It Works
- **Slug / path:** `/how-it-works`  _(flat fallback: `how-it-works`)_
- **SEO Title:** How It Works: The M.A.P. System | Ninja-360 Kansas City
- **Meta description:** The M.A.P. System - Make, Amplify, Promote. How Ninja-360 gets Kansas City businesses found and chosen on Google.
- **301:** (new page - no 301)

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,30px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.row{display:grid;grid-template-columns:120px 1fr;gap:22px;align-items:center;padding:26px 0;border-top:1px solid var(--n-line)}
.row img{width:120px;height:120px;object-fit:contain}
.row .st{font-size:12px;font-weight:800;color:var(--n-red);text-transform:uppercase;letter-spacing:.06em}
.row h3{font-size:21px;margin:4px 0 6px}
.belt{display:inline-block;margin-left:8px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--n-muted);border:1px solid var(--n-line);border-radius:20px;padding:3px 10px;vertical-align:middle}
@media(max-width:780px){.row{grid-template-columns:1fr;text-align:center}.row img{margin:0 auto}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>


<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">How it works</p>
  <h1 class="n-h1">The M.A.P. System</h1>
  <p class="n-lead">A simple, proven path to get your business found, chosen, and consistently ahead of your competition: Make, Amplify, Promote.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">

  <div class="row" style="border-top:0">
    <img src="https://files.leadconnectorhq.com/file/6b28217bb5461a1d58e501f3/ninja-360-white-belt-badge-v03.webp" alt="Ninja-360 Make - White Belt">
    <div>
      <p class="st">01 - Make</p>
      <h3>We Make Your Business Look Its Best<span class="belt">White Belt</span></h3>
      <p class="n-sub">We capture high-quality photos, video, drone, and 360&deg; content that instantly builds trust and shows customers why they should choose you. This is the raw material everything else is built on.</p>
    </div>
  </div>

  <div class="row">
    <img src="https://files.leadconnectorhq.com/file/6b28217b9e14be218e16b669/ninja-360-brown-belt-badge-v03.webp" alt="Ninja-360 Amplify - Brown Belt">
    <div>
      <p class="st">02 - Amplify</p>
      <h3>We Get You Showing Up on Google<span class="belt">Brown Belt</span></h3>
      <p class="n-sub">We optimize and publish your content so your business appears where customers are already searching &mdash; Google Maps, Search, your website, listings, and social.</p>
    </div>
  </div>

  <div class="row">
    <img src="https://files.leadconnectorhq.com/file/6b28217b0fa10ffa2cfdee40/ninja-360-black-belt-map-master-badge-v03.webp" alt="Ninja-360 Promote - Black Belt">
    <div>
      <p class="st">03 - Promote</p>
      <h3>We Keep You Visible &amp; Top of Search<span class="belt">Black Belt</span></h3>
      <p class="n-sub">We keep your business active, updated, and consistently visible with ongoing content and optimization &mdash; the recurring work that keeps you getting chosen over competitors.</p>
    </div>
  </div>

  <div style="text-align:center;margin-top:34px">
    <a class="n-btn" href="/pricing">See Pricing &amp; Belts</a>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Ready to get on the map?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit &mdash; we'll show you exactly where you stand.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 3. Services
- **Slug / path:** `/services`  _(flat fallback: `services`)_
- **SEO Title:** Services | Drone, 360 Tours, Matterport & Local SEO | Ninja-360
- **Meta description:** Ninja-360 services in Kansas City: drone, Google 360 tours, Matterport, photo/video, and Google Business Profile optimization.
- **301:** /our-services/ -> /services  |  /drone-photography-services/ -> /services#drone  |  /custom-virtual-tour-packages/ -> /services#tours

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,30px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.svc{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:8px}
.scard{background:#fff;border:1px solid var(--n-line);border-radius:12px;padding:22px}
.scard .ph{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--n-red)}
.scard h3{font-size:18px;margin:6px 0 6px}
.maprow{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}
.maprow b{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#fff;background:var(--n-red);border-radius:20px;padding:3px 10px}
@media(max-width:780px){.svc{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>


<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Services</p>
  <h1 class="n-h1">Everything you need to get found and chosen.</h1>
  <p class="n-lead">We capture it, publish it to Google, and keep it working &mdash; the full M.A.P. system, done for you.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section" id="make"><div class="n-wrap">
  <div class="maprow"><b>01 - Make</b></div>
  <h2 class="n-h2" style="margin-top:10px">Capture the right visuals</h2>
  <p class="n-sub">High-quality media that builds instant trust and shows customers why to choose you.</p>
  <div class="svc">
    <div class="scard" id="drone"><p class="ph">Drone</p><h3>Drone Photography</h3><p class="n-sub">Aerial photo &amp; video that makes your location and brand stand out.</p></div>
    <div class="scard" id="tours"><p class="ph">360 Tours</p><h3>Google &amp; Custom 360 Virtual Tours</h3><p class="n-sub">Immersive tours for Google Maps/Search, your website, Zillow, email, and social.</p></div>
    <div class="scard"><p class="ph">Matterport</p><h3>Matterport Walkthroughs</h3><p class="n-sub">Dollhouse 3D walkthroughs for real estate, hospitality, and large spaces.</p></div>
    <div class="scard"><p class="ph">Photo</p><h3>Professional &amp; Product Photography</h3><p class="n-sub">Clean, on-brand stills for your profile, site, and listings.</p></div>
    <div class="scard"><p class="ph">Video</p><h3>Video &amp; Social Content</h3><p class="n-sub">Reels, FPV, and interview-style video for YouTube, TikTok, and Facebook.</p></div>
  </div>
</div></section>

<section class="n-section" id="amplify" style="background:var(--n-soft)"><div class="n-wrap">
  <div class="maprow"><b>02 - Amplify</b></div>
  <h2 class="n-h2" style="margin-top:10px">Publish where customers search</h2>
  <p class="n-sub">We put your content where it gets seen &mdash; and ranked.</p>
  <div class="svc">
    <div class="scard"><p class="ph">Google</p><h3>Google Business Profile Optimization</h3><p class="n-sub">Complete, optimized, and publishing to Google Maps &amp; Search.</p></div>
    <div class="scard"><p class="ph">Listings</p><h3>Local Listings &amp; Citations</h3><p class="n-sub">Consistent name, address, and phone across the web.</p></div>
    <div class="scard"><p class="ph">Web</p><h3>Website &amp; Embeds</h3><p class="n-sub">Tours, video, and QR codes embedded where they convert.</p></div>
  </div>
</div></section>

<section class="n-section" id="promote"><div class="n-wrap">
  <div class="maprow"><b>03 - Promote</b></div>
  <h2 class="n-h2" style="margin-top:10px">Stay visible and keep getting chosen</h2>
  <p class="n-sub">Ongoing updates, content, and optimization so you stay ahead of competitors &mdash; the recurring work that compounds.</p>
  <p style="margin-top:14px"><a class="n-btn" href="/pricing">See Pricing &amp; Belts</a></p>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Not sure where you stand?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 4. Pricing
- **Slug / path:** `/pricing`  _(flat fallback: `pricing`)_
- **SEO Title:** Pricing - White, Brown & Black Belt | Ninja-360 Kansas City
- **Meta description:** Simple local-visibility pricing in Kansas City. Three belts - one-time build + monthly. Every plan starts with a free visibility audit.
- **301:** /google-virtual-tour-pricing-kansas-city/ -> /pricing   (RE-PASTE: live version is stale)

**Paste this into the Custom JS/HTML element:**

```html
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>
<!-- /pricing  -  paste into a GHL Custom Code block.
     NOTE: audit CTAs point to the home-page audit section (https://ninja360.net/#audit).
     Promote to a dedicated /free-audit page later when optimizing conversion.
     GHL PAGE SETTINGS:
       Title:  Pricing - White, Brown & Black Belt | Ninja-360 Kansas City
       Slug:   pricing
       Meta:   Simple local-visibility pricing in Kansas City. Three belts - one-time build + monthly. Every plan starts with a free visibility audit.
     Put the JSON-LD at the bottom of this file into the page HEAD (tracking code).
     StoryBrand: customer = hero, Ninja-360 = guide, audit = the obvious next step. -->

<section class="n-hero">
  <div class="n-wrap">
    <p class="n-eyebrow">Pricing</p>
    <h1 class="n-h1">Simple pricing. Pick your belt.</h1>
    <p class="n-lead">One-time build to get you set up, then a monthly plan that keeps you visible and getting chosen. Every plan starts with a free visibility audit - so you see exactly what you're buying before you commit.</p>
    <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
  </div>
</section>

<section class="n-section">
  <div class="n-wrap">
    <div class="n-map" style="grid-template-columns:repeat(3,1fr);align-items:stretch">

      <!-- WHITE BELT -->
      <div class="n-card" style="display:flex;flex-direction:column">
        <img class="belt-icon" src="https://files.leadconnectorhq.com/file/6b28217bb5461a1d58e501f3/ninja-360-white-belt-badge-v03.webp" alt="Ninja-360 White Belt" width="96" height="96">
        <p class="step">White Belt</p>
        <h3 class="n-h2" style="font-size:22px;margin:4px 0">Get on the map</h3>
        <p style="margin:6px 0 2px"><strong style="font-size:30px">$99</strong><span style="color:var(--n-muted)">/month</span></p>
        <p style="color:var(--n-muted);font-size:13.5px;margin:0 0 12px">$300 one-time build &middot; 6-month minimum</p>
        <ul style="font-size:14px;color:var(--n-ink);padding-left:18px;margin:0 0 16px">
          <li>Core media capture (Make)</li>
          <li>Google Business Profile optimization (Amplify)</li>
          <li>Published to Google Search &amp; Maps</li>
          <li>Monthly visibility upkeep (Promote)</li>
        </ul>
        <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:auto;text-align:center">Start with a Free Audit</a>
      </div>

      <!-- BROWN BELT (anchor) -->
      <div class="n-card" style="display:flex;flex-direction:column;border:2px solid var(--n-red);position:relative">
        <span style="position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--n-red);color:#fff;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;padding:4px 12px;border-radius:20px">Build fee waived</span>
        <img class="belt-icon" src="https://files.leadconnectorhq.com/file/6b28217b9e14be218e16b669/ninja-360-brown-belt-badge-v03.webp" alt="Ninja-360 Brown Belt" width="96" height="96">
        <p class="step">Brown Belt</p>
        <h3 class="n-h2" style="font-size:22px;margin:4px 0">Grow &amp; get chosen</h3>
        <p style="margin:6px 0 2px"><strong style="font-size:30px">$499</strong><span style="color:var(--n-muted)">/month</span></p>
        <p style="color:var(--n-muted);font-size:13.5px;margin:0 0 12px"><s>$1,000 build</s> waived when you start &middot; 12-month minimum</p>
        <ul style="font-size:14px;color:var(--n-ink);padding-left:18px;margin:0 0 16px">
          <li>Everything in White, expanded</li>
          <li>Premium media: drone + 360 tours</li>
          <li>Local listings &amp; citations</li>
          <li>Monthly content &amp; updates that keep you ahead</li>
          <li>Annual refresh available as add-on</li>
        </ul>
        <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:auto;text-align:center">Start with a Free Audit</a>
      </div>

      <!-- BLACK BELT -->
      <div class="n-card" style="display:flex;flex-direction:column;background:var(--n-black);color:#fff">
        <span style="display:inline-block;background:var(--n-red);color:#fff;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;padding:3px 10px;border-radius:20px;width:max-content">Build fee waived</span>
        <img class="belt-icon" src="https://files.leadconnectorhq.com/file/6b28217b0fa10ffa2cfdee40/ninja-360-black-belt-map-master-badge-v03.webp" alt="Ninja-360 Black Belt" width="96" height="96">
        <p class="step" style="margin-top:10px">Black Belt</p>
        <h3 class="n-h2" style="font-size:22px;margin:4px 0;color:#fff">Own your market</h3>
        <p style="margin:6px 0 2px"><strong style="font-size:30px">$999</strong><span style="color:#aeb6c0">/month</span></p>
        <p style="color:#aeb6c0;font-size:13.5px;margin:0 0 12px"><s>$3,000 build</s> waived when you start &middot; 18-month minimum</p>
        <ul style="font-size:14px;color:#e6e9ee;padding-left:18px;margin:0 0 16px">
          <li>Everything in Brown, premium tier</li>
          <li>Priority media &amp; ongoing optimization</li>
          <li><strong>Annual refresh included</strong></li>
          <li>Full M.A.P. system, managed for you</li>
        </ul>
        <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:auto;text-align:center">Start with a Free Audit</a>
      </div>

    </div>

    <p style="text-align:center;color:var(--n-muted);font-size:13px;margin-top:26px;max-width:760px;margin-left:auto;margin-right:auto">
      Auto-billing is required on all plans. Minimum terms apply; early termination requires payment of the remaining contract balance. Build fee is waived when you start on Brown or Black Belt. Annual refresh is included on Black Belt; available as an add-on on Brown Belt. Exact deliverables are confirmed in your free audit and Statement of Work.
    </p>
  </div>
</section>

<!-- include components/cta.html here -->

<!-- ===== PASTE THIS INTO THE PAGE HEAD (GHL tracking code) =====
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Local visibility / Google Business Profile optimization",
  "provider": { "@type": "ProfessionalService", "name": "Ninja-360 Digital Media", "telephone": "+1-844-360-6465", "areaServed": "Kansas City metro" },
  "offers": [
    { "@type": "Offer", "name": "White Belt", "price": "99", "priceCurrency": "USD", "description": "Monthly local visibility plan. $300 one-time build, 6-month minimum." },
    { "@type": "Offer", "name": "Brown Belt", "price": "499", "priceCurrency": "USD", "description": "Monthly plan with drone + 360 media. Build fee waived, 12-month minimum." },
    { "@type": "Offer", "name": "Black Belt", "price": "999", "priceCurrency": "USD", "description": "Premium managed plan, annual refresh included. Build fee waived, 18-month minimum." }
  ]
}
</script>
============================================================= -->

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 5. About
- **Slug / path:** `/about`  _(flat fallback: `about`)_
- **SEO Title:** About Ninja-360 | Kansas City's Visibility Guide
- **Meta description:** Meet Tim Petet, Google Certified Photographer and founder of Ninja-360 - helping Kansas City businesses get found and chosen on Google.
- **301:** /about-ninja-360-digital-marketing/ -> /about

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,30px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-ink);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.bio{display:grid;grid-template-columns:280px 1fr;gap:28px;align-items:start}
.bio .ph{aspect-ratio:3/4;background:#eef0f3;border:1px solid var(--n-line);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#8a929b;font-size:13px;text-align:center;padding:10px}
.creds{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.creds span{font-size:12px;font-weight:700;background:var(--n-soft);border:1px solid var(--n-line);border-radius:20px;padding:5px 11px;color:#3b454f}
@media(max-width:780px){.bio{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>


<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">About Ninja-360</p>
  <h1 class="n-h1">Your great work deserves to be found.</h1>
  <p class="n-lead">We're a Kansas City local-visibility studio. We know what it's like to watch lesser competitors get chosen first &mdash; and we built a system to fix it.</p>
</div></section>

<section class="n-section"><div class="n-wrap">
  <div class="bio">
    <div class="ph">[ Add Tim's photo here<br>upload to GHL media ]</div>
    <div>
      <p class="n-eyebrow">Founder</p>
      <h2 class="n-h2">Tim Petet &mdash; Owner / Operator</h2>
      <div class="creds">
        <span>Google Certified Photographer</span><span>Web Development</span><span>Graphic Design</span><span>Google Analytics</span><span>Google Ads</span>
      </div>
      <p class="n-sub">Tim is a web developer and photographer based in Kansas City. Ninja-360 was born from his fascination with virtual reality and digital media. Over the years he's contributed to companies like VinSolutions, Autotrader, dealer.com, and ScriptPro.</p>
      <p class="n-sub" style="margin-top:12px">A Kansas City native with deep ties to the local business community, Tim started doing Google virtual tours as a hobby. His skill earned him the Google Certified Photographer badge, which turned into local business leads &mdash; and the start of Ninja-360. With formal training in marketing and sales, he helps businesses thrive by building websites, optimizing Google Business Profiles, and managing local listings.</p>
    </div>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-soft)"><div class="n-wrap">
  <p class="n-eyebrow">Why we exist</p>
  <h2 class="n-h2">Most businesses aren't invisible because they're bad.</h2>
  <p class="n-sub" style="color:var(--n-muted)">They're invisible because their online presence doesn't match the quality of their work. We close that gap &mdash; with better visuals, a stronger Google presence, and a system that keeps you chosen. You stay the hero; we're the guide that gets you found.</p>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Let's get you found.</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 6. Our Work (hub)
- **Slug / path:** `/work`  _(flat fallback: `work`)_
- **SEO Title:** Our Work | Kansas City Visibility & Virtual Tours | Ninja-360
- **Meta description:** See Ninja-360's work across Kansas City - restaurants, real estate, schools, parks, dental, chiropractic, and more.
- **301:** /portfolio -> /work

- **Live layout (2026-12-18):** two Custom JS/HTML elements. Element 1 is the shared header, `dist/header.html`, the same on every page. Element 2 is the page body plus the shared footer. Edit the body in `pages/` or the header and footer in `components/`, run `python3 scripts/build.py`, and paste from `dist/`.

**Paste this into the page's body Custom JS/HTML element (built file `dist/work.html`):**

```html
<!-- /work  -  GHL SEO Title: Our Work | Kansas City Visibility &amp; Virtual Tours | Ninja 360
     BODY ONLY. No nav and no footer here: both come from components/site-header.html and
     components/site-footer.html. Do not paste this file; paste dist/work.html (body + shared footer)
     into the page's body Custom JS/HTML element. Rebuild with: python3 scripts/build.py
     Card links are the live root slugs (checked 2026-12-18). Brand: charcoal #31343B, orange #FF6A00. -->
<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');
.w-hero,.w-sec{font-family:'Poppins',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;line-height:1.5;box-sizing:border-box}
.w-hero *,.w-sec *{box-sizing:border-box}
.w-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.w-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0 60px}
.w-sec{padding:56px 0;background:#f6f7f9;color:#1a1d22}
.w-dark{background:#31343B;color:#fff;text-align:center}
.w-eyebrow{display:flex;align-items:center;gap:10px;margin:0;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:800;color:#d4d7dd}
.w-eyebrow:before{content:"";width:22px;height:3px;background:#FF6A00;flex:none}
.w-dark .w-eyebrow{justify-content:center}
.w-h1,.w-h2{font-family:'Playfair Display',Georgia,serif;font-weight:800;letter-spacing:-.01em}
.w-h1{font-size:clamp(30px,5vw,50px);line-height:1.08;margin:12px 0 14px;max-width:820px}
.w-h2{font-size:clamp(24px,3.2vw,36px);line-height:1.15;margin:8px 0 10px;color:#fff}
.w-lead{font-size:18px;color:#d4d7dd;max-width:720px;margin:0}
.w-dark .w-lead{margin:0 auto}
.w-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;margin-top:24px;background:#FF6A00;color:#111;font-weight:700;padding:12px 26px;border-radius:8px;text-decoration:none;font-size:17px}
.w-btn:hover,.w-btn:focus-visible{background:#ff7f26;color:#111}
.w-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.w-card{display:flex;flex-direction:column;align-items:flex-start;text-decoration:none;color:#1a1d22;background:#fff;border:1px solid #e2e4e7;border-radius:12px;padding:22px;transition:border-color .15s,box-shadow .15s}
.w-card:hover,.w-card:focus-visible{border-color:#FF6A00;box-shadow:0 6px 18px rgba(0,0,0,.08)}
.w-feat{border:2px solid #FF6A00}
.w-badge{background:#FF6A00;color:#111;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;border-radius:20px;padding:3px 10px;margin-bottom:8px}
.w-t{font-weight:700;font-size:18px}
.w-d{color:#575B63;font-size:14px;margin-top:4px}
.w-a{color:#1a1d22;font-weight:700;font-size:14px;margin-top:auto;padding-top:12px;text-decoration:underline;text-decoration-color:#FF6A00;text-decoration-thickness:2px;text-underline-offset:4px}
.w-hero a:focus-visible,.w-sec a:focus-visible{outline:2px solid #FF6A00;outline-offset:3px}
@media(max-width:900px){.w-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.w-grid{grid-template-columns:1fr}.w-hero{padding:48px 0 40px}}
</style>

<section class="w-hero"><div class="w-wrap">
  <p class="w-eyebrow">Our Work</p>
  <h1 class="w-h1">Real businesses. Found and chosen on Google.</h1>
  <p class="w-lead">A decade of putting Kansas City businesses on the map &mdash; from single storefronts to a 15+ location restaurant chain. Browse by industry.</p>
  <a class="w-btn" href="https://ninja360.net/free-audit">Get My Free Visibility Audit</a>
</div></section>

<section class="w-sec"><div class="w-wrap">
  <div class="w-grid">
    <a class="w-card w-feat" href="https://ninja360.net/restaurants"><span class="w-badge">Flagship</span><span class="w-t">Restaurants</span><span class="w-d">15+ location chain case study (54th Street Grill) plus single-location restaurants.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/real-estate"><span class="w-t">Real Estate</span><span class="w-d">Residential &amp; commercial tours for listings, Zillow, and social.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/automotive"><span class="w-t">Automotive</span><span class="w-d">Dealership lots, showrooms, and service departments.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/gyms-fitness"><span class="w-t">Gyms &amp; Fitness</span><span class="w-d">Equipment, classes, and facilities that drive walk-ins.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/hospitality"><span class="w-t">Hotels &amp; Hospitality</span><span class="w-d">Rooms, lobbies, and amenities that drive direct bookings.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/schools"><span class="w-t">Schools &amp; Athletics</span><span class="w-d">Campus and athletics walkthroughs for families and recruits.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/parks-and-recreation"><span class="w-t">Parks &amp; Events</span><span class="w-d">Venues, parks, and events captured in immersive 360.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/medical-and-dental"><span class="w-t">Medical &amp; Dental</span><span class="w-d">Trust-building visuals and Google visibility for practices.</span><span class="w-a">See the work &rarr;</span></a>
    <a class="w-card" href="https://ninja360.net/wellness-and-chiropractic"><span class="w-t">Wellness &amp; Chiropractic</span><span class="w-d">Get your practice found where patients are searching.</span><span class="w-a">See the work &rarr;</span></a>
  </div>
</div></section>

<section class="w-sec w-dark"><div class="w-wrap">
  <p class="w-eyebrow">See what your customers see</p>
  <h2 class="w-h2">Your business could be next.</h2>
  <p class="w-lead">Start with a free visibility audit and see exactly where you stand on Google.</p>
  <a class="w-btn" href="https://ninja360.net/free-audit">Get My Free Visibility Audit</a>
</div></section>

<!-- SITE FOOTER  -  one footer for every page (Home, Work, Schools first; sweep of 2026-12-18).
     Paste into its own Custom JS/HTML element at the very bottom of the page. Remove any older footer
     (nf-foot) from the page code so there is only this one.
     Logo: Tim's GHL Media file ninja360-logo-main-transparent.png (do not swap for another copy).
     Brand: charcoal #31343B, orange #FF6A00, Poppins. Address policy Option B: Gladstone, MO only. -->
<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
[id^="section-"]:has(.nx-foot),[id^="section-"]:has(.nx-foot) div:has(.nx-foot){padding:0!important;margin:0!important;max-width:none!important;width:100%!important;min-height:0!important}
.nx-foot,.nx-foot *{box-sizing:border-box}
.nx-foot{background:#31343B;border-top:3px solid #FF6A00;color:#D4D7DD;font-family:'Poppins',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;font-size:15px;line-height:1.55;padding:44px 0 20px}
.nx-fin{max-width:1240px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:32px}
.nx-fbrand img{display:block;width:170px;height:auto;margin:-6px 0 10px -8px}
.nx-fbrand p{margin:0;max-width:300px}
.nx-fh{margin:0 0 10px;color:#fff;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
.nx-fcol a,.nx-fcol span{display:block;padding:5px 0;color:#D4D7DD;text-decoration:none}
.nx-fcol a:hover,.nx-fcol a:focus-visible{color:#fff;text-decoration:underline;text-decoration-color:#FF6A00;text-decoration-thickness:2px;text-underline-offset:4px}
.nx-foot a:focus-visible{outline:2px solid #FF6A00;outline-offset:3px}
.nx-fbot{max-width:1240px;margin:28px auto 0;padding:16px 22px 0;border-top:1px solid rgba(255,255,255,.12);font-size:13px;color:#B9BDC6}
@media(max-width:900px){.nx-fin{grid-template-columns:1fr 1fr;gap:28px 22px}.nx-fbrand{grid-column:1/-1}}
@media(max-width:520px){.nx-fcol a,.nx-fcol span{padding:9px 0}}
</style>
<footer class="nx-foot">
  <div class="nx-fin">
    <div class="nx-fbrand">
      <img src="https://files.leadconnectorhq.com/file/6b08d7645374a3433db50b35/ninja360-logo-main-transparent.png" alt="Ninja 360 Digital Media. We put you on the M.A.P." width="1254" height="1254" loading="lazy" decoding="async">
      <p>Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p>
    </div>
    <div class="nx-fcol">
      <p class="nx-fh">Explore</p>
      <a href="https://ninja360.net/">Home</a>
      <a href="https://ninja360.net/how-it-works">How It Works</a>
      <a href="https://ninja360.net/work">Work</a>
      <a href="https://ninja360.net/services">Services</a>
      <a href="https://ninja360.net/pricing">Pricing</a>
      <a href="https://ninja360.net/about">About</a>
      <a href="https://ninja360.net/contact">Contact</a>
    </div>
    <div class="nx-fcol">
      <p class="nx-fh">Contact</p>
      <a href="tel:+18443606465">Call 844-360-NINJA</a>
      <a href="mailto:info@ninja360.net">info@ninja360.net</a>
      <a href="https://ninja360.net/free-audit">Free Visibility Audit</a>
      <span>Gladstone, MO</span>
    </div>
    <div class="nx-fcol">
      <p class="nx-fh">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nx-fbot">&copy; Ninja 360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 7. Work: Restaurants (flagship)
- **Slug / path:** `/work/restaurants`  _(flat fallback: `work-restaurants`)_
- **SEO Title:** Restaurant Virtual Tours | Kansas City | Ninja-360
- **Meta description:** Restaurant 360 virtual tours and Google visibility in Kansas City. See how we put a 15+ location chain (54th Street Grill) on the map across MO and TX.
- **301:** /restaurant-virtual-tours-kc/ -> /work/restaurants

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:22px}
.step{background:#fff;border:1px solid var(--n-line);border-radius:12px;padding:20px}
.step b{color:var(--n-red);font-size:12px;letter-spacing:.05em;text-transform:uppercase}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:12px 14px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 6px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.steps,.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>


<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Restaurants</p>
  <h1 class="n-h1">Restaurant visibility that fills tables.</h1>
  <p class="n-lead">360 tours, drone, and Google publishing that show diners your space before they ever walk in &mdash; across single locations and multi-state chains.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Flagship case study</p>
  <h2 class="n-h2">54th Street Grill &mdash; a 15+ location chain</h2>
  <p class="n-sub">A growing restaurant chain needs consistent, search-ready visibility in every market it operates. Here's how we delivered it.</p>
  <div class="steps">
    <div class="step"><b>The problem</b><p class="n-sub" style="margin:6px 0 0">Each location lived or died by local search, but presence was inconsistent market to market.</p></div>
    <div class="step"><b>What we did</b><p class="n-sub" style="margin:6px 0 0">Captured and published 360 tours (plus drone &amp; video) for each location, optimized for Google Maps and Search.</p></div>
    <div class="step"><b>The outcome</b><p class="n-sub" style="margin:6px 0 0">One brand, found everywhere &mdash; a repeatable visibility system across 16+ locations in MO &amp; TX.</p></div>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-soft)"><div class="n-wrap">
  <p class="n-eyebrow">Every location on the map</p>
  <h2 class="n-h2">16 locations. One consistent presence.</h2>
  <div class="n-grid">
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7vGKJ" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Zona Rosa, MO - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Zona Rosa, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://virtualtour.ninja-360.com/share/collection/7cSTD" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Olathe, KS - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Olathe, KS</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://virtualtour.ninja-360.com/share/collection/7cCF0" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Independence, MO - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Independence, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://virtualtour.ninja-360.com/share/collection/7qzC7" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Lee's Summit, MO - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Lee's Summit, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7kKRj" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Chesterfield, MO - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Chesterfield, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7kybV" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Glen Carbon, MO - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Glen Carbon, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7YWBv" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Frisco, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Frisco, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/N70Kn/collection/7kNG4" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in McKinney, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">McKinney, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7kRVv" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Irving, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Irving, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7Yj01" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Mansfield, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Mansfield, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7Yt0W" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Lewisville, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Lewisville, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7v9Md" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Pflugerville, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Pflugerville, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7LiveOak" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in Live Oak, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">Live Oak, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7YrRN" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in The Colony, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">The Colony, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7q4hX" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in City Base West, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">City Base West, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/NPwbW/collection/7kr2K" loading="lazy" allowfullscreen title="54th Street Grill 360 virtual tour in The Rim, TX - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">54th Street Grill</h3><p class="wc-city">The Rim, TX</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">One location or fifty &mdash; we'll put you on the map.</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit and see exactly where your restaurant shows up on Google.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 8. Work: Real Estate
- **Slug / path:** `/work/real-estate`  _(flat fallback: `work-real-estate`)_
- **SEO Title:** Real Estate Virtual Tours | Kansas City | Ninja-360
- **Meta description:** 360 real estate virtual tours in Kansas City - residential & commercial. Add to your website, Zillow, and social.
- **301:** /real-estate-virtual-tours/ -> /work/real-estate

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,30px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.val{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:8px}
.vc{background:#fff;border:1px solid var(--n-line);border-radius:12px;padding:20px}
.vc h3{font-size:17px;margin:0 0 6px}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:14px 16px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 8px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.val,.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>


<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Real Estate</p>
  <h1 class="n-h1">Real Estate Virtual Tours</h1>
  <p class="n-lead">360 virtual tours for residential and commercial real estate &mdash; the perfect sales tool. Add them to your website, Zillow, or any social platform, with drone and custom video available.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Selected work</p>
  <h2 class="n-h2">Tours that sell the space</h2>
  <p class="n-sub">Let buyers explore from the comfort of their home or phone, day or night.</p>
  <div class="n-grid">
    <article class="wc">
      <iframe class="wc-embed" src="https://kuula.co/share/collection/71MZY?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Residential real estate 360 virtual tour in Kansas City - Ninja-360"></iframe>
      <div class="wc-body"><h3 class="wc-name">Residential Listing</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
    </article>
    <article class="wc">
      <iframe class="wc-embed" src="https://kuula.co/share/collection/7K4nF?logo=1&info=1&fs=1&vr=0&sd=1&autop=7&thumbs=1" loading="lazy" allowfullscreen title="Real estate 360 virtual tour collection in Kansas City - Ninja-360"></iframe>
      <div class="wc-body"><h3 class="wc-name">Property Collection</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
    </article>
    <article class="wc">
      <iframe class="wc-embed" src="https://my.matterport.com/show/?m=eZRCdUnCQRQ&play=1" loading="lazy" allowfullscreen allow="xr-spatial-tracking" title="Real estate Matterport walkthrough in Kansas City - Ninja-360"></iframe>
      <div class="wc-body"><h3 class="wc-name">Matterport Walkthrough</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>Matterport</span></div></div>
    </article>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-soft)"><div class="n-wrap">
  <p class="n-eyebrow">Why it works</p>
  <h2 class="n-h2">More and more leads come from search and social</h2>
  <div class="val">
    <div class="vc"><h3>Priceless for buyers</h3><p class="n-sub">An immersive experience that sets your listing apart and keeps buyers engaged longer.</p></div>
    <div class="vc"><h3>Goes everywhere</h3><p class="n-sub">Add it to your website, Zillow, email, and social &mdash; plus drone and custom video.</p></div>
    <div class="vc"><h3>QR-code ready</h3><p class="n-sub">Put a QR code of the tour on flyers and business cards so buyers can explore on the go.</p></div>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">List it. Tour it. Sell it.</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 9. Work: Automotive
- **Slug / path:** `/work/automotive`  _(flat fallback: `work-automotive`)_
- **SEO Title:** Automotive & Dealership Virtual Tours | Kansas City
- **Meta description:** Automotive and dealership 360 tours, drone, and video in Kansas City. Showcase your lot, showroom, and service department.
- **301:** /automotive-virtual-tours/ -> /work/automotive

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:13px 15px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 7px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>

<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Automotive</p>
  <h1 class="n-h1">Automotive &amp; Dealership Tours</h1>
  <p class="n-lead">Showcase your lot, showroom, and service department with immersive media that brings buyers in before they ever drive over.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Selected work</p>
  <h2 class="n-h2">The kind of work we do for dealerships &amp; car shows</h2>
  <p class="n-sub">A sample of our automotive and event coverage. We'll capture your lot, showroom, and service department the same way.</p>
  <div class="n-grid">
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/WmYVQPVZKcI" loading="lazy" allowfullscreen title="Karman Kar Show video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Karman Kar Show</h3><p class="wc-city">Merriam, KS</p><div class="wc-badges"><span>Video</span></div></div>
      </article>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Want this for your business?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 10. Work: Gyms & Fitness
- **Slug / path:** `/work/gyms-fitness`  _(flat fallback: `work-gyms-fitness`)_
- **SEO Title:** Gym & Fitness Virtual Tours | Kansas City | Ninja-360
- **Meta description:** Gym and fitness 360 virtual tours in Kansas City - show prospects your equipment, classes, and vibe. Book a demo.
- **301:** /gym-virtual-tours/ -> /work/gyms-fitness

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-btn-2{display:inline-block;border:2px solid var(--n-red);color:var(--n-red);font-weight:700;padding:12px 24px;border-radius:8px;text-decoration:none;font-size:16px;margin-left:10px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:8px}
.gc{background:#fff;border:1px solid var(--n-line);border-radius:12px;padding:22px}
.gc h3{font-size:18px;margin:0 0 6px}
.cap{display:grid;grid-template-columns:repeat(2,1fr);gap:10px 26px;margin-top:14px;max-width:760px}
.cap div{display:flex;gap:10px;align-items:flex-start;font-size:15px;color:var(--n-ink)}
.cap b{color:var(--n-red)}
@media(max-width:780px){.g3,.cap{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>

<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Gyms &amp; Fitness</p>
  <h1 class="n-h1">Turn &ldquo;just looking&rdquo; into walk-ins.</h1>
  <p class="n-lead">Most people tour three gyms before they join one. A 360 virtual tour lets them tour yours first &mdash; from their phone, at 11pm, while they're deciding. The clean, busy, well-equipped one usually wins.</p>
  <div style="margin-top:24px">
    <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
    <a class="n-btn-2" href="https://ninja360.net/#section-JXWJCHUYEK">Book a Demo Walkthrough</a>
  </div>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Why it works for gyms</p>
  <h2 class="n-h2">Members choose what they can already picture themselves in</h2>
  <div class="g3">
    <div class="gc"><h3>Show the floor, not a stock photo</h3><p class="n-sub" style="margin:0">Let prospects walk your equipment, studios, and amenities in 360 &mdash; the energy of a real, busy gym sells memberships.</p></div>
    <div class="gc"><h3>Win the late-night decision</h3><p class="n-sub" style="margin:0">Your tour is open 24/7 on Google, your site, and social &mdash; right when someone is comparing gyms and ready to commit.</p></div>
    <div class="gc"><h3>Stand out on Google</h3><p class="n-sub" style="margin:0">An optimized Google profile with a 360 tour and fresh photos outranks and out-converts the gym down the street.</p></div>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-soft)"><div class="n-wrap">
  <p class="n-eyebrow">What we capture</p>
  <h2 class="n-h2">Your whole space, member-ready</h2>
  <div class="cap">
    <div><b>&bull;</b><span>Equipment floor &amp; free-weight area</span></div>
    <div><b>&bull;</b><span>Group fitness &amp; studio spaces</span></div>
    <div><b>&bull;</b><span>Locker rooms, showers &amp; amenities</span></div>
    <div><b>&bull;</b><span>Front desk &amp; first-impression entry</span></div>
    <div><b>&bull;</b><span>Exterior &amp; parking (drone optional)</span></div>
    <div><b>&bull;</b><span>Class &amp; trainer highlight video</span></div>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">Be our next gym walkthrough</p>
  <h2 class="n-h2" style="color:#fff">Want to see what yours would look like?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit &mdash; we'll show you where your gym shows up on Google and what a tour would add.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 11. Work: Hotels & Hospitality
- **Slug / path:** `/work/hospitality`  _(flat fallback: `work-hospitality`)_
- **SEO Title:** Hotel & B&B Virtual Tours | Kansas City | Ninja-360
- **Meta description:** Hotel and bed-and-breakfast 360 virtual tours in Kansas City. Let guests walk your space before they book.
- **301:** /hotel-bed-and-breakfast-virtual-tours/ -> /work/hospitality

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:13px 15px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 7px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>

<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Hotels &amp; Hospitality</p>
  <h1 class="n-h1">Hotel &amp; B&amp;B Virtual Tours</h1>
  <p class="n-lead">Let guests walk your rooms, lobby, and amenities before they book &mdash; immersive tours that drive direct reservations.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Selected work</p>
  <h2 class="n-h2">Hotels &amp; Hospitality we've put on the map</h2>
  <div class="n-grid">
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7bvCk?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Mira Flores Air BnB 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Mira Flores Air BnB</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7kdQv?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Chateau Shakespeare 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Chateau Shakespeare</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/n9eyHLexhaE" loading="lazy" allowfullscreen title="Marketing for Bed &amp; Breakfasts video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Marketing for Bed &amp; Breakfasts</h3><p class="wc-city"></p><div class="wc-badges"><span>Video</span></div></div>
      </article>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Want this for your business?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 12. Work: Schools & Athletics
- **Slug / path:** `/schools`  _(live slug; root, not `/work/schools`)_
- **SEO Title:** School & Athletic Virtual Tours | Kansas City
- **Meta description:** School and athletic 360 tours and drone video in Kansas City. Campus walkthroughs for families and recruits.
- **301:** /school-virtual-tours/ -> /schools
- **Step settings:** Author meta blank or "Ninja 360 Digital Media". No `og:type` line in the step's custom head code (GHL adds its own).
- **Rework 2026-12-18:** NKC Early Education Center first and large, Bishop Miege (Matterport) second, MU Wolpers Hall third, videos below; Book a call + Call 844-360-NINJA; brand orange `#FF6A00`.

- **Live layout (2026-12-18):** two Custom JS/HTML elements. Element 1 is the shared header, `dist/header.html`, the same on every page. Element 2 is the page body plus the shared footer. Edit the body in `pages/` or the header and footer in `components/`, run `python3 scripts/build.py`, and paste from `dist/`.

**Paste this into the page's body Custom JS/HTML element (built file `dist/schools.html`):**

```html
<!-- /schools  -  GHL SEO Title: School &amp; Athletic Virtual Tours | Kansas City
     Meta: School and athletic 360 tours and drone video in Kansas City. Campus walkthroughs for families and recruits.
     BODY ONLY. No nav and no footer here: both come from components/site-header.html and
     components/site-footer.html. Do not paste this file; paste dist/schools.html (body + shared footer)
     into the page's second Custom JS/HTML element. Rebuild with: python3 scripts/build.py
     Order (Tim, 12/18): NKC Early Education Center (showstopper) > Bishop Miege (Matterport) > MU Wolpers Hall > videos. -->
<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');
/* GHL wrapper of the live /schools step (section > rows > columns): remove its box and padding so the
   nav and the page run edge to edge. The id belongs to that step; if the step is rebuilt it does nothing. */
#section-V47lNoSyX7,#section-V47lNoSyX7 .c-row,#section-V47lNoSyX7 .c-column,#section-V47lNoSyX7 .inner{padding:0!important;margin:0!important;max-width:none!important;width:100%!important}
.n-hero,.n-section,.n-show{font-family:'Poppins',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;line-height:1.5}
.n-h1,.n-h2{font-family:'Playfair Display',Georgia,serif}
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-wide{max-width:1280px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0;background:var(--n-soft);color:var(--n-ink)}
.n-white{background:#fff}
.n-dark{background:var(--n-black);color:#fff}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0 56px}
.n-eyebrow{display:flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-muted);font-weight:800;margin:0}
.n-eyebrow:before{content:"";width:22px;height:3px;background:var(--n-red);flex:none}
.n-hero .n-eyebrow,.n-dark .n-eyebrow{color:#d4d7dd}
.n-h1{font-size:clamp(30px,5vw,50px);line-height:1.08;margin:12px 0 14px;font-weight:800;letter-spacing:-.02em;max-width:820px}
.n-h2{font-size:clamp(24px,3.2vw,36px);line-height:1.15;font-weight:800;margin:8px 0 4px}
.n-show .n-h2{font-size:clamp(30px,4.4vw,52px)}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px;margin:0}
.n-place{margin:0 0 16px;font-size:15px;color:var(--n-muted)}
.n-dark .n-place{color:#c9ccd3}
.n-cap{margin:12px 0 0;font-size:14px;color:var(--n-muted)}
.n-dark .n-cap{color:#d4d7dd}
.n-cap+.n-cap{margin-top:4px}
.n-actions{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:26px}
.n-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:48px;background:var(--n-red);color:#111;font-weight:700;padding:12px 26px;border-radius:8px;text-decoration:none;font-size:17px}
.n-btn:hover{background:#ff7f26;color:#111}
.n-link{display:inline-flex;align-items:center;min-height:44px;color:#fff;font-weight:700;font-size:17px;text-decoration:underline;text-decoration-color:var(--n-red);text-decoration-thickness:2px;text-underline-offset:4px}
.n-link:hover{color:#fff}
.n-note{margin:16px 0 0;font-size:14px;color:#c9ccd3}
.n-note a{color:#fff;text-decoration:underline;text-decoration-color:var(--n-red);text-underline-offset:3px}
.n-show{padding:8px 0 64px}
.n-frame{position:relative;aspect-ratio:16/9;width:100%;overflow:hidden;border-radius:14px;background:#000;margin-top:8px}
.n-frame.n-big{min-height:420px;max-height:82vh;box-shadow:0 18px 50px rgba(0,0,0,.45)}
.n-frame iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0}
.n-vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:26px 22px;margin-top:24px}
.n-group{font-family:inherit;font-size:17px;line-height:1.35;font-weight:700;color:var(--n-ink);margin:34px 0 0}
.n-vgrid-b{margin-top:14px}
.n-vid{margin:0}
.n-lite{position:relative;display:block;aspect-ratio:16/9;overflow:hidden;border-radius:12px;background:#000}
.n-lite img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}
.n-lite iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0}
.n-play{position:absolute;left:14px;bottom:14px;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--n-red);color:#111}
.n-vid figcaption{margin-top:10px}
.n-vid figcaption strong{display:block;font-size:16px;line-height:1.3;color:var(--n-ink)}
.n-vid figcaption span{display:block;font-size:14px;color:var(--n-muted)}
.n-center{text-align:center}
.n-center .n-actions{justify-content:center}
.n-center p.n-lead{margin:0 auto}
@media(max-width:760px){.n-hero{padding:48px 0 36px}.n-section{padding:44px 0}.n-wrap,.n-wide{padding:0 18px}.n-frame{aspect-ratio:1/1}.n-frame.n-big{aspect-ratio:4/5;min-height:0;max-height:none}.n-vgrid{grid-template-columns:1fr}}
@media(max-height:520px){.n-frame,.n-frame.n-big{aspect-ratio:16/9;min-height:0;max-height:86vh}}
@supports not (aspect-ratio:1/1){.n-frame,.n-lite{height:0;padding-top:56.25%}.n-frame.n-big{min-height:0;max-height:none}
@media(max-width:760px){.n-frame{padding-top:100%}.n-frame.n-big{padding-top:125%}}}
</style>

<!-- HERO -->
<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">School virtual tours &middot; Kansas City</p>
  <h1 class="n-h1">Let families walk through your school before they ever visit.</h1>
  <p class="n-lead">Give families and recruits a full walkthrough of your campus, facilities, and athletics &mdash; anytime, from anywhere.</p>
  <div class="n-actions">
    <a class="n-btn" href="https://links.ninja360.net/widget/bookings/ninja360-strategy">Book a call</a>
    <a class="n-link" href="tel:+18443606465">Call 844-360-NINJA</a>
  </div>
  <p class="n-note">Or start with a <a href="https://ninja360.net/free-audit">free visibility audit</a>.</p>
</div></section>

<!-- 1. NKC Early Education Center (showstopper) -->
<section class="n-dark n-show"><div class="n-wide">
  <p class="n-eyebrow">Featured tour</p>
  <h2 class="n-h2">NKC Early Education Center</h2>
  <p class="n-place">Gladstone, MO &middot; 360&deg; tour</p>
  <div class="n-frame n-big">
    <iframe src="https://kuula.co/share/collection/7qhgl?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen allow="xr-spatial-tracking; fullscreen" title="NKC Early Education Center 360 virtual tour - Ninja 360"></iframe>
  </div>
  <p class="n-cap">Located in Gladstone, MO. Virtual tour and marketing tool provided to the North Kansas City School District.</p>
  <p class="n-cap">Tap or drag to look around.</p>
</div></section>

<!-- 2. Bishop Miege High School (Matterport) -->
<section class="n-section n-white"><div class="n-wrap">
  <p class="n-eyebrow">Matterport 3D tour</p>
  <h2 class="n-h2">Bishop Miege High School</h2>
  <p class="n-place">Roeland Park, KS</p>
  <div class="n-frame">
    <iframe src="https://my.matterport.com/show/?m=S2h5AJc2P2n" loading="lazy" allowfullscreen allow="xr-spatial-tracking; fullscreen" title="Bishop Miege High School Matterport 3D tour - Ninja 360"></iframe>
  </div>
  <p class="n-cap">Located in Roeland Park, KS. Lets families tour the school online without an in-person visit.</p>
</div></section>

<!-- 3. MU Dorm - Wolpers Hall -->
<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">360&deg; tour</p>
  <h2 class="n-h2">MU Dorm &ndash; Wolpers Hall</h2>
  <p class="n-place">Columbia, MO</p>
  <div class="n-frame">
    <iframe src="https://kuula.co/share/collection/7cz0w?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen allow="xr-spatial-tracking; fullscreen" title="MU Dorm - Wolpers Hall 360 virtual tour - Ninja 360"></iframe>
  </div>
  <p class="n-cap">Located in Columbia, MO. University of Missouri residence hall.</p>
</div></section>

<!-- 4. Videos (thumbnail first; the player loads when someone presses play) -->
<section class="n-section n-white"><div class="n-wrap">
  <p class="n-eyebrow">Campus video</p>
  <h2 class="n-h2">Aerial and campus video</h2>
  <div class="n-vgrid">
    <figure class="n-vid">
      <a class="n-lite" href="https://www.youtube.com/watch?v=8DvMYjNC21U" data-yt="8DvMYjNC21U" data-title="Sky View Over William Jewell College video - Ninja 360" target="_blank" rel="noopener" aria-label="Play video: Sky View Over William Jewell College, Liberty, MO"><img src="https://i.ytimg.com/vi/8DvMYjNC21U/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span class="n-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span></a>
      <figcaption><strong>Sky View Over William Jewell College</strong><span>Liberty, MO</span></figcaption>
    </figure>
    <figure class="n-vid">
      <a class="n-lite" href="https://www.youtube.com/watch?v=0AWe6tF-lkg" data-yt="0AWe6tF-lkg" data-title="Nixa High School Stadium video - Ninja 360" target="_blank" rel="noopener" aria-label="Play video: Nixa High School Stadium, Nixa, MO"><img src="https://i.ytimg.com/vi/0AWe6tF-lkg/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span class="n-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span></a>
      <figcaption><strong>Nixa High School Stadium</strong><span>Nixa, MO</span></figcaption>
    </figure>
  </div>
  <h3 class="n-group">Marshall School District: new school opening and marketing.</h3>
  <div class="n-vgrid n-vgrid-b">
    <figure class="n-vid">
      <a class="n-lite" href="https://www.youtube.com/watch?v=Y_jqPnfiQuo" data-yt="Y_jqPnfiQuo" data-title="Marshall Intermediate Grand Opening video - Ninja 360" target="_blank" rel="noopener" aria-label="Play video: Marshall Intermediate Grand Opening, Marshall, MO"><img src="https://i.ytimg.com/vi/Y_jqPnfiQuo/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span class="n-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span></a>
      <figcaption><strong>Marshall Intermediate Grand Opening</strong><span>Marshall, MO</span></figcaption>
    </figure>
    <figure class="n-vid">
      <a class="n-lite" href="https://www.youtube.com/watch?v=WIPvwiAatEM" data-yt="WIPvwiAatEM" data-title="Marshall Intermediate - Drop-off video - Ninja 360" target="_blank" rel="noopener" aria-label="Play video: Marshall Intermediate Drop-off, Marshall, MO"><img src="https://i.ytimg.com/vi/WIPvwiAatEM/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span class="n-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span></a>
      <figcaption><strong>Marshall Intermediate &ndash; Drop-off</strong><span>Marshall, MO</span></figcaption>
    </figure>
    <figure class="n-vid">
      <a class="n-lite" href="https://www.youtube.com/watch?v=ttDP1DDXzC0" data-yt="ttDP1DDXzC0" data-title="Spainhower Primary - Drop-off video - Ninja 360" target="_blank" rel="noopener" aria-label="Play video: Spainhower Primary Drop-off, Marshall, MO"><img src="https://i.ytimg.com/vi/ttDP1DDXzC0/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span class="n-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg></span></a>
      <figcaption><strong>Spainhower Primary &ndash; Drop-off</strong><span>Marshall, MO</span></figcaption>
    </figure>
  </div>
</div></section>

<!-- CLOSE -->
<section class="n-section n-dark n-center"><div class="n-wrap">
  <h2 class="n-h2" style="color:#fff">Let's look at your buildings together.</h2>
  <p class="n-lead" style="margin-top:10px">Book a 45-minute call, or call us and we'll take it from there.</p>
  <div class="n-actions">
    <a class="n-btn" href="https://links.ninja360.net/widget/bookings/ninja360-strategy">Book a call</a>
    <a class="n-link" href="tel:+18443606465">Call 844-360-NINJA</a>
  </div>
  <p class="n-note">Prefer email? <a href="mailto:info@ninja360.net">info@ninja360.net</a>. Or start with a <a href="https://ninja360.net/free-audit">free visibility audit</a>.</p>
</div></section>

<script>
/* Click-to-play: swap the thumbnail for the YouTube player. Without JS the card is a plain link to YouTube. */
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a.n-lite[data-yt]') : null;
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&rel=0&playsinline=1';
  f.title = a.getAttribute('data-title') || 'Video';
  f.allow = 'autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.setAttribute('allowfullscreen', '');
  var box = document.createElement('div');
  box.className = 'n-lite';
  box.appendChild(f);
  a.parentNode.replaceChild(box, a);
});
</script>

<!-- SITE FOOTER  -  one footer for every page (Home, Work, Schools first; sweep of 2026-12-18).
     Paste into its own Custom JS/HTML element at the very bottom of the page. Remove any older footer
     (nf-foot) from the page code so there is only this one.
     Logo: Tim's GHL Media file ninja360-logo-main-transparent.png (do not swap for another copy).
     Brand: charcoal #31343B, orange #FF6A00, Poppins. Address policy Option B: Gladstone, MO only. -->
<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
[id^="section-"]:has(.nx-foot),[id^="section-"]:has(.nx-foot) div:has(.nx-foot){padding:0!important;margin:0!important;max-width:none!important;width:100%!important;min-height:0!important}
.nx-foot,.nx-foot *{box-sizing:border-box}
.nx-foot{background:#31343B;border-top:3px solid #FF6A00;color:#D4D7DD;font-family:'Poppins',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;font-size:15px;line-height:1.55;padding:44px 0 20px}
.nx-fin{max-width:1240px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:32px}
.nx-fbrand img{display:block;width:170px;height:auto;margin:-6px 0 10px -8px}
.nx-fbrand p{margin:0;max-width:300px}
.nx-fh{margin:0 0 10px;color:#fff;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
.nx-fcol a,.nx-fcol span{display:block;padding:5px 0;color:#D4D7DD;text-decoration:none}
.nx-fcol a:hover,.nx-fcol a:focus-visible{color:#fff;text-decoration:underline;text-decoration-color:#FF6A00;text-decoration-thickness:2px;text-underline-offset:4px}
.nx-foot a:focus-visible{outline:2px solid #FF6A00;outline-offset:3px}
.nx-fbot{max-width:1240px;margin:28px auto 0;padding:16px 22px 0;border-top:1px solid rgba(255,255,255,.12);font-size:13px;color:#B9BDC6}
@media(max-width:900px){.nx-fin{grid-template-columns:1fr 1fr;gap:28px 22px}.nx-fbrand{grid-column:1/-1}}
@media(max-width:520px){.nx-fcol a,.nx-fcol span{padding:9px 0}}
</style>
<footer class="nx-foot">
  <div class="nx-fin">
    <div class="nx-fbrand">
      <img src="https://files.leadconnectorhq.com/file/6b08d7645374a3433db50b35/ninja360-logo-main-transparent.png" alt="Ninja 360 Digital Media. We put you on the M.A.P." width="1254" height="1254" loading="lazy" decoding="async">
      <p>Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p>
    </div>
    <div class="nx-fcol">
      <p class="nx-fh">Explore</p>
      <a href="https://ninja360.net/">Home</a>
      <a href="https://ninja360.net/how-it-works">How It Works</a>
      <a href="https://ninja360.net/work">Work</a>
      <a href="https://ninja360.net/services">Services</a>
      <a href="https://ninja360.net/pricing">Pricing</a>
      <a href="https://ninja360.net/about">About</a>
      <a href="https://ninja360.net/contact">Contact</a>
    </div>
    <div class="nx-fcol">
      <p class="nx-fh">Contact</p>
      <a href="tel:+18443606465">Call 844-360-NINJA</a>
      <a href="mailto:info@ninja360.net">info@ninja360.net</a>
      <a href="https://ninja360.net/free-audit">Free Visibility Audit</a>
      <span>Gladstone, MO</span>
    </div>
    <div class="nx-fcol">
      <p class="nx-fh">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nx-fbot">&copy; Ninja 360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 13. Work: Parks & Events
- **Slug / path:** `/work/parks-events`  _(flat fallback: `work-parks-events`)_
- **SEO Title:** Park, Rec & Event Virtual Tours | Kansas City
- **Meta description:** Park, rec, and event 360 tours and drone reels in Kansas City. Experience the space before you arrive.
- **301:** /parks-virtual-tours/ -> /work/parks-events  |  /concerts-events-virtual-tours/ -> /work/parks-events

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:13px 15px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 7px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>

<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Parks &amp; Events</p>
  <h1 class="n-h1">Park, Rec &amp; Event Tours</h1>
  <p class="n-lead">Capture venues, parks, and events in immersive 360 so visitors and planners can experience the space before they arrive.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Selected work</p>
  <h2 class="n-h2">Parks &amp; Events we've put on the map</h2>
  <div class="n-grid">
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7KhwK?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Hodge Park 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Hodge Park</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7KhxG?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Shoal Creek Park 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Shoal Creek Park</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7v5F9?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Parade of Hearts 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Parade of Hearts</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7vl7D?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Parade of Hearts &ndash; Pt. 2 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Parade of Hearts &ndash; Pt. 2</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7vkh6?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Parade of Hearts &ndash; Pt. 3 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Parade of Hearts &ndash; Pt. 3</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/yjIPaWmI9_U" loading="lazy" allowfullscreen title="CPKC Stadium &ndash; Cinematic Reel video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">CPKC Stadium &ndash; Cinematic Reel</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>Video</span></div></div>
      </article>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Want this for your business?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 14. Work: Medical & Dental
- **Slug / path:** `/work/medical-dental`  _(flat fallback: `work-medical-dental`)_
- **SEO Title:** Dental & Medical Visibility | Kansas City | Ninja-360
- **Meta description:** Dental and medical 360 tours and Google visibility in Kansas City. Build trust before the first visit.
- **301:** (new page - no 301)

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:13px 15px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 7px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>

<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Medical &amp; Dental</p>
  <h1 class="n-h1">Dental &amp; Medical Visibility</h1>
  <p class="n-lead">Build trust before the first visit &mdash; polished 360 tours, video, and an optimized Google profile that gets patients to choose you.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Selected work</p>
  <h2 class="n-h2">Medical &amp; Dental we've put on the map</h2>
  <div class="n-grid">
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7Djws?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Atchison Family Dental 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Atchison Family Dental</h3><p class="wc-city">Atchison, KS</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7DM8X?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Marx Family Dental 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Marx Family Dental</h3><p class="wc-city">Gladstone, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/IRu4cR4cYsc" loading="lazy" allowfullscreen title="Atchison Family Dental video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Atchison Family Dental</h3><p class="wc-city">Atchison, KS</p><div class="wc-badges"><span>Video</span></div></div>
      </article>
  </div>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Want this for your business?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---

## 15. Work: Wellness & Chiropractic
- **Slug / path:** `/work/wellness-chiro`  _(flat fallback: `work-wellness-chiro`)_
- **SEO Title:** Chiropractic & Wellness Visibility | Kansas City
- **Meta description:** Chiropractic and wellness 360 tours and video in Kansas City. A full visibility system for multi-location practices.
- **301:** (new page - no 301)

**Paste this into the Custom JS/HTML element:**

```html
<style>
:root{--n-red:#FF6A00;--n-red-dk:#E65F00;--n-black:#31343B;--n-ink:#1a1d22;--n-muted:#575B63;--n-line:#e2e4e7;--n-soft:#f6f7f9;}
.n-wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.n-section{padding:56px 0}
.n-hero{background:linear-gradient(135deg,#31343B,#23262b);color:#fff;padding:72px 0}
.n-eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--n-red);font-weight:800}
.n-h1{font-size:clamp(28px,5vw,46px);line-height:1.08;margin:10px 0 14px;font-weight:800;letter-spacing:-.02em}
.n-h2{font-size:clamp(22px,3vw,32px);font-weight:800;margin:0 0 10px}
.n-lead{font-size:18px;color:#d4d7dd;max-width:720px}
.n-sub{color:var(--n-muted);max-width:760px;font-size:16px}
.n-btn{display:inline-block;background:var(--n-red);color:#fff;font-weight:700;padding:14px 26px;border-radius:8px;text-decoration:none;font-size:16px}
.n-btn:hover{background:var(--n-red-dk)}
.n-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px;margin-top:22px}
.wc{background:#fff;border:1px solid var(--n-line);border-radius:12px;overflow:hidden}
.wc-embed{aspect-ratio:16/9;width:100%;border:0;display:block;background:#000}
.wc-body{padding:13px 15px}
.wc-name{font-weight:800;font-size:16px;margin:0}
.wc-city{color:var(--n-muted);font-size:13px;margin:2px 0 7px}
.wc-badges span{display:inline-block;font-size:11px;font-weight:700;background:#f0f2f5;color:#3b454f;border-radius:20px;padding:3px 9px}
@media(max-width:780px){.n-grid{grid-template-columns:1fr}}
</style>

<!-- NAV -->
<style>
.nv-nav{position:sticky;top:0;z-index:50;background:#31343B;border-bottom:1px solid rgba(255,255,255,.08)}
.nv-in{max-width:1080px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nv-logo{display:flex;align-items:center;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.01em;margin-right:auto;color:#fff}
.nv-logo span{color:#FF6A00}
.nv-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.nv-links a{color:#d4d7dd;text-decoration:none;font-weight:600;font-size:14px}
.nv-links a:hover{color:#fff}
.nv-cta{background:#FF6A00;color:#fff !important;padding:9px 16px;border-radius:7px;font-weight:700}
.nv-cta:hover{background:#E65F00}
@media(max-width:640px){.nv-logo{font-size:18px}.nv-links{gap:13px;font-size:13px;width:100%;justify-content:flex-start}}
</style>
<nav class="nv-nav"><div class="nv-in">
  <a class="nv-logo" href="/">NINJA<span>360</span><sup style="font-size:.5em;margin-left:2px;vertical-align:super">™</sup></a>
  <div class="nv-links">
    <a href="/how-it-works">How It Works</a>
    <a href="/work">Work</a>
    <a href="/services">Services</a>
    <a href="/pricing">Pricing</a>
    <a href="/about">About</a>
    <a class="nv-cta" href="https://ninja360.net/#section-JXWJCHUYEK">Free Audit</a>
  </div>
</div></nav>

<section class="n-hero"><div class="n-wrap">
  <p class="n-eyebrow">Our Work &middot; Wellness &amp; Chiropractic</p>
  <h1 class="n-h1">Chiropractic &amp; Wellness Visibility</h1>
  <p class="n-lead">Show your space and put your practice where patients are already searching. Here's a multi-location practice we keep visible end to end.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK" style="margin-top:22px">Get My Free Visibility Audit</a>
</div></section>

<section class="n-section"><div class="n-wrap">
  <p class="n-eyebrow">Selected work</p>
  <h2 class="n-h2">Wellness &amp; Chiropractic we've put on the map</h2>
  <div class="n-grid">
      <article class="wc">
        <iframe class="wc-embed" src="https://kuula.co/share/collection/7JJgQ?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3" loading="lazy" allowfullscreen title="Kobler Chiropractic 360 virtual tour - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Kobler Chiropractic</h3><p class="wc-city">Kansas City, MO</p><div class="wc-badges"><span>360 Tour</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/X3ORPaoWxO8" loading="lazy" allowfullscreen title="Kobler &ndash; Meet the Team video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Kobler &ndash; Meet the Team</h3><p class="wc-city">Gladstone, MO</p><div class="wc-badges"><span>Video</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/C-0JGmM2I_I" loading="lazy" allowfullscreen title="Dr. Jeremy Kobler, DC &ndash; Owner video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Dr. Jeremy Kobler, DC &ndash; Owner</h3><p class="wc-city"></p><div class="wc-badges"><span>Video</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/9IGEqsUr-_s" loading="lazy" allowfullscreen title="Meet Dr. Brian Frame video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Meet Dr. Brian Frame</h3><p class="wc-city"></p><div class="wc-badges"><span>Video</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/rjd7dXvk3eg" loading="lazy" allowfullscreen title="New Location &ndash; Overland Park video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">New Location &ndash; Overland Park</h3><p class="wc-city">Overland Park, KS</p><div class="wc-badges"><span>Video</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/GXcYLcl_zQ8" loading="lazy" allowfullscreen title="Massage Services video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Massage Services</h3><p class="wc-city"></p><div class="wc-badges"><span>Video</span></div></div>
      </article>
      <article class="wc">
        <iframe class="wc-embed" src="https://www.youtube.com/embed/9Z0lUDX50lY" loading="lazy" allowfullscreen title="Adjustments While Pregnant video - Ninja-360"></iframe>
        <div class="wc-body"><h3 class="wc-name">Adjustments While Pregnant</h3><p class="wc-city"></p><div class="wc-badges"><span>Video</span></div></div>
      </article>
  </div>
  <p class="n-sub" style="margin-top:18px">Kobler Chiropractic is a multi-location case study &mdash; see the full video series on our <a href="https://www.youtube.com/@ninja360net" style="color:var(--n-red);font-weight:700">YouTube channel</a>.</p>
</div></section>

<section class="n-section" style="background:var(--n-black);color:#fff;text-align:center"><div class="n-wrap">
  <p class="n-eyebrow">See what your customers see</p>
  <h2 class="n-h2" style="color:#fff">Want this for your business?</h2>
  <p class="n-lead" style="margin:0 auto 22px">Start with a free visibility audit.</p>
  <a class="n-btn" href="https://ninja360.net/#section-JXWJCHUYEK">Get My Free Visibility Audit</a>
</div></section>

<!-- FOOTER -->
<style>
.nf-foot{background:#23262b;color:#cfd3d9;padding:44px 0 18px}
.nf-in{max-width:1080px;margin:0 auto;padding:0 22px;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:26px}
.nf-foot a{color:#cfd3d9;text-decoration:none;font-size:14px}
.nf-foot a:hover{color:#fff}
.nf-h{color:#fff;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 10px}
.nf-col a{display:block;margin:6px 0}
.nf-brand b{color:#fff;font-size:20px}.nf-brand b span{color:#FF6A00}
.nf-bottom{max-width:1080px;margin:20px auto 0;padding:14px 22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#9aa0a8}
@media(max-width:780px){.nf-in{grid-template-columns:1fr}}
</style>
<footer class="nf-foot">
  <div class="nf-in">
    <div class="nf-brand"><b>NINJA<span>360</span></b><p style="font-size:14px;margin:10px 0 0;max-width:330px">Kansas City's local visibility system. We help local businesses get found and chosen on Google.</p></div>
    <div class="nf-col"><p class="nf-h">Explore</p><a href="/how-it-works">How It Works</a><a href="/work">Our Work</a><a href="/services">Services</a><a href="/pricing">Pricing</a><a href="/about">About</a></div>
    <div class="nf-col">
      <p class="nf-h">Contact</p>
      <a href="tel:+18443606465">(844) 360-6465</a>
      <a href="https://ninja360.net/#section-JXWJCHUYEK">Free Visibility Audit</a>
      <span style="display:block;margin:6px 0;font-size:14px">Kansas City, MO</span>
      <p class="nf-h" style="margin-top:14px">Follow</p>
      <a href="https://www.facebook.com/ninja360net">Facebook</a>
      <a href="https://www.instagram.com/ninja360net">Instagram</a>
      <a href="https://www.youtube.com/@ninja360net">YouTube</a>
      <a href="https://www.tiktok.com/@ninja360net">TikTok</a>
      <a href="https://www.linkedin.com/company/ninja360/">LinkedIn</a>
    </div>
  </div>
  <div class="nf-bbb" style="max-width:1080px;margin:18px auto 0;padding:0 22px"><a href="https://www.bbb.org/us/mo/kansas-city/profile/drone-photographies/ninja-360-digital-media-0714-1000088875/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-nebraska.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-1000088875.png" style="border: 0;" alt="Ninja 360 Digital Media BBB Business Review" /></a></div>
  <div class="nf-bottom">&copy; Ninja-360 Digital Media. All rights reserved.</div>
</footer>
```

---
