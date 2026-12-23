#!/usr/bin/env python3
"""Stamp the one shared header and footer into paste-ready files for GoHighLevel.

Source of truth:  components/site-header.html, components/site-footer.html, pages/<page>.html (body only)
Output (dist/):   header.html          -> the page's top Custom JS/HTML element (same on every page)
                  footer.html          -> a bottom Custom JS/HTML element, for pages built from native GHL sections (Home)
                  <slug>.html          -> page body + shared footer, for pages whose body is one code element
                  about.html           -> header + body + footer in ONE file: the live /about page is a single code element

Edit the components, run this, commit, and paste from dist/. Never edit dist/ by hand.
"""
import pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
header = (root / "components/site-header.html").read_text()
footer = (root / "components/site-footer.html").read_text()
# slug -> body file. Add a page here once its body has no nav or footer of its own.
PAGES = {"schools": "pages/work-schools.html", "work": "pages/work.html", "about": "pages/about.html"}
# Pages whose live GHL page is a single Custom JS/HTML element: the header goes into the same file.
ONE_ELEMENT = {"about"}
dist = root / "dist"; dist.mkdir(exist_ok=True)
(dist / "header.html").write_text(header)
(dist / "footer.html").write_text(footer)
for slug, src in PAGES.items():
    path = root / src
    if not path.exists():
        continue
    body = path.read_text()
    if "<nav" in body or "<footer" in body:
        sys.exit(f"{src} still has its own <nav> or <footer>; remove it before building.")
    top = header.rstrip() + "\n\n" if slug in ONE_ELEMENT else ""
    (dist / f"{slug}.html").write_text(top + body.rstrip() + "\n\n" + footer)
    print(f"dist/{slug}.html  {len((dist / f'{slug}.html').read_bytes())} bytes")
print(f"dist/header.html  {len(header.encode())} bytes")
print(f"dist/footer.html  {len(footer.encode())} bytes")
