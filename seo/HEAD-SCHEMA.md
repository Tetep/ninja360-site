# Head Schema Pack — paste into each GHL page's HEAD (Page Settings → Custom Code → Head)

Rich results + AI search. Each block is live `<script>` (NOT commented). One page can
hold multiple blocks. VideoObject blocks already live in services/about/work-restaurants
(video branch) — these ADD the entity/FAQ schema around them.

---

## EVERY PAGE (site-wide) — Organization + WebSite
```html
<script type="application/ld+json">
{
  "@context":"https://schema.org","@type":"ProfessionalService",
  "@id":"https://ninja360.net/#org",
  "name":"Ninja 360 Digital Media",
  "description":"Kansas City local-visibility studio. We help local businesses get found and chosen on Google with drone, 360 virtual tours, Matterport, video, and Google Business Profile optimization.",
  "url":"https://ninja360.net",
  "telephone":"+1-844-360-6465",
  "areaServed":[{"@type":"City","name":"Gladstone, MO"},{"@type":"Place","name":"Kansas City metro (MO/KS)"}],
  "priceRange":"$99–$999/mo",
  "address":{"@type":"PostalAddress","addressLocality":"Gladstone","addressRegion":"MO","addressCountry":"US"},
  "founder":{"@type":"Person","name":"Tim Petet"},
  "sameAs":["https://www.youtube.com/@ninja360net","https://www.facebook.com/ninja360net","https://www.instagram.com/ninja360net","https://www.linkedin.com/company/ninja360/","https://www.tiktok.com/@ninja360net"]
}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"Ninja 360 Digital Media","alternateName":["Ninja 360","Ninja360"],"url":"https://ninja360.net/"}
</script>
```

---

## /about — Person (Tim Petet) = the Key Person of Influence "Profile" pillar
```html
<script type="application/ld+json">
{
  "@context":"https://schema.org","@type":"Person",
  "name":"Tim Petet",
  "jobTitle":"Founder & Local Visibility Strategist",
  "worksFor":{"@type":"Organization","name":"Ninja 360 Digital Media","@id":"https://ninja360.net/#org"},
  "url":"https://ninja360.net/about",
  "knowsAbout":["Local SEO","Google Business Profile optimization","360 virtual tours","Drone photography","Matterport","Video marketing","Local visibility"],
  "hasCredential":[{"@type":"EducationalOccupationalCredential","credentialCategory":"certification","name":"Google Certified Photographer"}],
  "alumniOf":["VinSolutions","Autotrader","dealer.com","ScriptPro"],
  "homeLocation":{"@type":"Place","name":"Kansas City, Missouri"},
  "sameAs":["https://www.youtube.com/@ninja360net","https://www.linkedin.com/company/ninja360/","https://www.facebook.com/ninja360net","https://www.instagram.com/ninja360net"]
}
</script>
```

---

## /services — Service + OfferCatalog
```html
<script type="application/ld+json">
{
  "@context":"https://schema.org","@type":"Service",
  "serviceType":"Local visibility & Google Business Profile optimization",
  "provider":{"@type":"ProfessionalService","@id":"https://ninja360.net/#org"},
  "areaServed":"Kansas City metro (MO/KS)",
  "hasOfferCatalog":{"@type":"OfferCatalog","name":"Ninja 360 Services","itemListElement":[
    {"@type":"Offer","itemOffered":{"@type":"Service","name":"Drone Photography"}},
    {"@type":"Offer","itemOffered":{"@type":"Service","name":"Google & Custom 360 Virtual Tours"}},
    {"@type":"Offer","itemOffered":{"@type":"Service","name":"Matterport Walkthroughs"}},
    {"@type":"Offer","itemOffered":{"@type":"Service","name":"Professional & Product Photography"}},
    {"@type":"Offer","itemOffered":{"@type":"Service","name":"Video & Social Content"}},
    {"@type":"Offer","itemOffered":{"@type":"Service","name":"Google Business Profile Optimization"}}
  ]}
}
</script>
```

---

## /how-it-works — FAQPage (matches the visible FAQ on the page; V02 2026-12-20, no prices)
```html
<script type="application/ld+json">
{
  "@context":"https://schema.org","@type":"FAQPage","mainEntity":[
    {"@type":"Question","name":"Which belt is right for me?","acceptedAnswer":{"@type":"Answer","text":"New business or new location: White gets you on the map. Established: Brown gets you chosen. Chains and multi-location: Black. Your free audit and a quick call make it clear."}},
    {"@type":"Question","name":"What happens on capture day?","acceptedAnswer":{"@type":"Answer","text":"We come to you and shoot your 360 tour, photos and, depending on your package, drone and video. Most shoots take about an hour. We schedule around your busy times."}},
    {"@type":"Question","name":"How long until I'm live?","acceptedAnswer":{"@type":"Answer","text":"We shoot within 7 days of signing. White Belt goes live within 14 days of the shoot, Brown within 21. Visibility keeps building every month after that."}},
    {"@type":"Question","name":"Do I need a website?","acceptedAnswer":{"@type":"Answer","text":"No. Much of local visibility lives on your Google Business Profile, Maps and listings. If you have a site, we embed your tour and video there too. If you don't, Brown Belt can include one."}},
    {"@type":"Question","name":"What areas do you serve?","acceptedAnswer":{"@type":"Answer","text":"We're based in Gladstone and serve the greater Kansas City metro across Missouri and Kansas, plus multi-location clients in other markets."}},
    {"@type":"Question","name":"What does it cost?","acceptedAnswer":{"@type":"Answer","text":"It depends on your belt or the services you pick. You get a clear quote after your free audit and call, before anything starts."}}
  ]
}
</script>
```

---

## /work/restaurants & /services & /about — VideoObject
Already included in the video-branch versions of those files (in the head comment marked
"PASTE THIS INTO THE PAGE HEAD"). Fill the REPLACE placeholders (name, description,
uploadDate YYYY-MM-DD, duration PT#M#S) before publishing.
