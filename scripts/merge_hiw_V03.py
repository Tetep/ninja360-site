import re,sys
src='/tmp/hiw-custom-code-4vpCzgLG4n__.html'
h=open(src).read()
def rep(old,new,count=1):
    global h
    assert h.count(old)>=1, old[:80]
    h=h.replace(old,new,count)
# 1 belt labels off the M.A.P. steps; old belt mascots out
for b in ['White','Brown','Black']: rep(f' <i>{b} Belt</i>','')
h,n=re.subn(r'<span class="medal"><img alt="Ninja 360 (White|Brown|Black) Belt mascot"[^>]*/></span>','',h); assert n==3
# 2 hero ghost -> plan
rep('<a class="ghost" href="#steps">See the three steps <span aria-hidden="true">↓</span></a>','<a class="ghost" href="#plan">See how it works <span aria-hidden="true">↓</span></a>')
CSS='''<style>
#nhw .go{margin:30px auto 0;max-width:760px;text-align:center;background:var(--card);border:1px solid rgba(255,106,0,.45);border-radius:14px;padding:20px 22px}
#nhw .go b{display:block;font-family:'Playfair Display',Georgia,serif;font-size:24px;color:#fff}
#nhw .go>span{display:block;margin-top:6px;color:#cfd3db;font-size:15.5px}
#nhw .go .m{color:var(--orange);font-weight:800}
#nhw .belts{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:32px}
#nhw .belt{position:relative;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:26px 22px 24px;text-align:center;display:flex;flex-direction:column}
#nhw .belt.top{border-color:rgba(255,106,0,.65);box-shadow:0 18px 40px rgba(255,106,0,.12)}
#nhw .belt .bd{width:150px;height:150px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle at 44% 40%,rgba(255,106,0,.5) 0%,rgba(255,106,0,.22) 35%,rgba(255,106,0,.06) 60%,rgba(255,106,0,0) 72%)}
#nhw .belt .bd img{width:150px;height:150px;object-fit:contain;display:block}
#nhw .belt .who{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-top:6px}
#nhw .belt h3{font-size:26px;margin-top:6px}
#nhw .belt .tg{color:var(--orange);font-weight:700;margin-top:2px}
#nhw .belt ul{list-style:none;text-align:left;margin:16px 0 0;padding:0;flex:1}
#nhw .belt li{position:relative;padding:7px 0 7px 26px;color:#d6dae2;font-size:14.5px;border-top:1px solid var(--line)}
#nhw .belt li::before{content:'';position:absolute;left:4px;top:13px;width:10px;height:10px;border-radius:50%;background:var(--orange)}
#nhw .belt .tm2{margin-top:14px;font-size:13px;color:var(--muted)}
#nhw .belt .btn{margin-top:16px;padding:13px 20px;font-size:15px}
#nhw .addons{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;margin-top:26px}
#nhw .addons .lb{color:var(--muted);font-size:14px;font-weight:600}
#nhw .addons .ch{border:1px solid rgba(255,106,0,.55);border-radius:999px;padding:8px 15px;font-size:14px;font-weight:600;color:#fff;background:rgba(255,106,0,.08)}
#nhw .alc{text-align:center;margin-top:16px;color:var(--muted);font-size:15px}
#nhw .belief{text-align:center}
#nhw .belief blockquote{max-width:820px;margin:14px auto 0;font-family:'Playfair Display',Georgia,serif;font-size:clamp(21px,2.6vw,30px);line-height:1.35;color:#fff}
#nhw .belief blockquote .you{display:block;margin-top:10px;color:var(--orange);font-weight:900;font-size:1.4em}
#nhw .belief p.small{margin-top:16px;color:var(--muted);font-size:16px}
@media(max-width:980px){#nhw .belts{grid-template-columns:1fr;max-width:520px;margin-left:auto;margin-right:auto}}
</style>'''
PLAN='''<section aria-labelledby="nhw-plan-h" class="sec" id="plan"><div class="wrap"><p class="eyebrow">The plan</p><h2 id="nhw-plan-h">Three steps. Then we go.</h2><ol class="steps3"><li class="stp"><span aria-hidden="true" class="num">01</span><h3>Get your free audit</h3><p>See exactly what customers see when they search for you. Then a quick call to find your best option.</p></li><li class="stp"><span aria-hidden="true" class="num">02</span><h3>Pick your belt or services</h3><p>A package built for your stage, or single services from our à la carte menu.</p></li><li class="stp"><span aria-hidden="true" class="num">03</span><h3>Agree on terms &amp; timeline</h3><p>You sign off on what we will deliver and when. No surprises.</p></li></ol><div class="go"><b>And then&hellip; we go.</b><span>We <span class="m">M</span>ake it, <span class="m">A</span>mplify it and <span class="m">P</span>romote it.</span></div></div></section>'''
FAQ_SITE_OLD='If you do have a website, we can embed your tours and video there too.'
FAQ_SITE_NEW='If you do have a website, we embed your tours and video there too. If you don\u2019t, Brown Belt can include one.'
BELTS='''<section aria-labelledby="nhw-belts-h" class="sec pp" id="belts"><div class="wrap"><p class="eyebrow">Pick your belt</p><h2 id="nhw-belts-h">Built for where you are.</h2><p class="lead">New, established or many locations. Your free audit and call tell us which one fits.</p><div class="belts">
<div class="belt"><div class="bd"><img alt="Ninja 360 White Belt badge" height="150" loading="lazy" src="https://files.leadconnectorhq.com/file/6b2c0ecdfd0784331254da39/ninja-360-white-belt-badge-v05.webp" width="150"/></div><p class="who">New business or new location</p><h3>White Belt</h3><p class="tg">Get on the map</p><ul><li>Your name, address &amp; phone set up right on Google</li><li>Google Business Profile fully built out</li><li>Google 360 tour + pro photos</li><li>Monthly upkeep and a simple report</li></ul><p class="tm2">Live within 14 days of your shoot</p><a class="btn" href="https://ninja360.net/free-audit">Start with a free audit</a></div>
<div class="belt top"><div class="bd"><img alt="Ninja 360 Brown Belt badge" height="150" loading="lazy" src="https://files.leadconnectorhq.com/file/6b35fba91ef20fbecb044b04/ninja-360-brown-belt-badge-v05.webp" width="150"/></div><p class="who">Established business</p><h3>Brown Belt</h3><p class="tg">Get chosen</p><ul><li>Everything in White</li><li>Your business set up on Apple Maps and Yelp</li><li>Custom VR tour for your website that sells for you 24/7</li><li>Promo videos and graphics made for your socials</li><li>Drone, aerial &amp; product photos</li><li>A website, if you need one</li></ul><p class="tm2">Live within 21 days of your shoot</p><a class="btn" href="https://ninja360.net/free-audit">Start with a free audit</a></div>
<div class="belt"><div class="bd"><img alt="Ninja 360 Black Belt M.A.P. Master badge" height="150" loading="lazy" src="https://files.leadconnectorhq.com/file/6b35fba9baafdd1a153edfb0/ninja-360-black-belt-map-master-badge-v05.webp" width="150"/></div><p class="who">Chains &amp; multi-location</p><h3>Black Belt</h3><p class="tg">M.A.P. Master</p><ul><li>White + Brown documented at every location</li><li>Custom FPV fly-through promo video, planned with your team and starring your people</li><li>The custom Facility Ninja: a digital twin of each site</li><li>Manage contractors and assets in one place</li><li>Custom scope per site</li></ul><p class="tm2">Scoped per location</p><a class="btn" href="https://ninja360.net/free-audit">Talk to us</a></div>
</div><div class="addons"><span class="lb">Add to any belt:</span><span class="ch">Local Listings sync</span><span class="ch">Reputation Manager</span></div><p class="alc">Just need one thing? Drone, 360 tours, Matterport, photo or video: <a href="https://ninja360.net/services">see the à la carte menu</a>.</p></div></section>'''
START_NEW='''<section aria-labelledby="nhw-flow-h" class="sec" id="start"><div class="wrap"><p class="eyebrow">What happens next</p><h2 id="nhw-flow-h">From first call to found and chosen.</h2><ol class="steps4"><li class="stp"><span aria-hidden="true" class="num">01</span><h3>Audit &amp; call</h3><p>See where you stand, then pick your belt or services.</p></li><li class="stp"><span aria-hidden="true" class="num">02</span><h3>Capture day</h3><p>Within 7 days of signing: drone, 360°, 3D, photo and video.</p></li><li class="stp"><span aria-hidden="true" class="num">03</span><h3>Live on Google</h3><p>14 to 21 days after the shoot, on Maps, Search and your website.</p></li><li class="stp"><span aria-hidden="true" class="num">04</span><h3>Every month</h3><p>Fresh posts, upkeep and your numbers.</p></li></ol><a class="btn" href="https://ninja360.net/free-audit">Start with the free audit <span aria-hidden="true">→</span></a></div></section>'''
BELIEF='''<section aria-labelledby="nhw-why-h" class="sec belief" id="why"><div class="wrap"><p class="eyebrow" id="nhw-why-h">Why it works</p><blockquote>Tech will keep changing. We change with it. But telling your story and showing off your business and your people is always the true path. Our secret sauce?<span class="you">You.</span></blockquote><p class="small">We are a small Kansas City business too, helping another one.</p></div></section>'''
# 3 plan before #steps (with css)
i=h.find('<section aria-labelledby="nhw-steps-h"'); assert i>0
h=h[:i]+CSS+PLAN+h[i:]
# 4 belts after #promote
j=h.find('<section aria-labelledby="nhw-flow-h"'); assert j>0
k=h.find('</section>',j)+len('</section>')
h=h[:j]+BELTS+START_NEW+BELIEF+h[k:]
# 5 FAQ website (visible + schema)
assert h.count(FAQ_SITE_OLD)==2, h.count(FAQ_SITE_OLD)
h=h.replace(FAQ_SITE_OLD,FAQ_SITE_NEW)
open(sys.argv[1],'w').write(h); print(len(h))
