# Korea Café Edit — Coffee, Bakeries, Desserts & Tea Culture in Korea

An independent English-language editorial magazine about Korean café culture, desserts, bakeries and tea. Static HTML, CSS and vanilla JS — no build step, no framework, no backend. Ready for GitHub Pages, Cloudflare Pages or any static host.

**Status: local preview only (pre-launch).** The site is deliberately **not indexed**: every HTML page carries `<meta name="robots" content="noindex, nofollow">` and `robots.txt` is `Disallow: /`. Nothing has been pushed to GitHub and no domain is attached. It is the fifth English property, following the same staging pattern as `sites/kbeauty-local-edit` (Seoul Skin Edit).

---

## Structure

```
korean-cafe-edit/
├── index.html                     Homepage — editorial hero, filter tabs, article cards, Editor's pick, the four moves, Topic Explorer
├── about.html                     About + editorial policy + disclaimers
├── contact.html                   Contact form (composes an email via mailto) + work-with-us
├── privacy.html                   Privacy policy incl. Google AdSense / cookies disclosure (#cookies)
├── terms.html                     Terms of use (informational only, not legal/dietary advice)
├── 404.html                       Not-found page
├── articles/
│   ├── korean-cafe-culture-guide.html        (Café Culture, ~3,000 words)
│   └── korean-desserts-bakery-guide.html     (Desserts & Bakery, ~3,000 words)
├── assets/
│   ├── style.css                  Design system (espresso brown / linen cream / sepia gold; Lora + Inter)
│   ├── main.js                    SITE_ARTICLES data → search, topic counts, latest list, auto related articles; filters, menu, TOC, share, contact form, Seoul clock
│   └── favicon.svg
├── images/                        28 real photos (WebP, 1600 px wide; portrait 1200 px) + SOURCES.md pointer
├── ASSET_CREDITS.md               Full credit table: photographer, source page, licence, dimensions (StockSnap CC0 + Wikimedia Commons CC BY / CC BY-SA)
├── robots.txt                     Disallow: / (pre-launch)
├── ads.txt                        Placeholder — see "Before you publish"
├── sitemap.xml                    Dormant until launch
└── README.md
```

## Run locally

```bash
cd sites/korean-cafe-edit
python3 -m http.server 8000
# open http://localhost:8000
```

No build step. Editing HTML/CSS/JS is enough.

---

## Pre-launch noindex setup (KEEP UNTIL DOMAIN IS ATTACHED)

The site must stay invisible to search engines while it is only a local/staging build:

1. **Every HTML page** (`index.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`, both files in `articles/`) has this tag right after the viewport meta:
   ```html
   <meta name="robots" content="noindex, nofollow">
   ```
2. **robots.txt** contains `User-agent: *` / `Disallow: /`.
3. **ads.txt** is a commented placeholder (no live ad serving).
4. **sitemap.xml** exists but is dormant; do not submit it to Search Console yet.
5. **Canonical / Open Graph / JSON-LD URLs** all point at the placeholder host `https://koreacafeedit.com` (marked with `SITE_URL` comments in each file's head). They are harmless while noindexed and make the launch switch a one-line find-and-replace.
6. There is **no `CNAME`** file and no GitHub repository.

### Launch checklist — when the `.com` domain is connected

- [ ] Buy/attach the domain and configure HTTPS (GitHub Pages / Cloudflare Pages custom domain).
- [ ] **Remove `noindex`**: delete the line `<meta name="robots" content="noindex, nofollow">` from every HTML file (8 files: root × 6 + articles × 2 … plus any new article). Quick check: `grep -rl 'noindex' --include='*.html' .` must return nothing.
- [ ] **Open robots.txt**: replace the `User-agent: * / Disallow: /` block with `User-agent: *` / `Allow: /` (keep the comment).
- [ ] **Set SITE_URL**: replace every `https://koreacafeedit.com` (and bare `koreacafeedit.com`) with the live domain in `canonical`, `og:url`, `og:image`, `twitter:image`, `<meta property="article:...">` and all JSON-LD blocks (`index.html`, both articles, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `sitemap.xml`). `grep -rl 'koreacafeedit.com' .` lists every file.
- [ ] **AdSense**: paste the AdSense loader into `<head>` of each page; add `<meta name="google-adsense-account" content="ca-pub-…">`. Replace each `.ad-slot` placeholder span (home band + article rail) with the real `<ins class="adsbygoogle">` unit — or delete the placeholder if you prefer no ads at launch. Add the publisher line from AdSense to `ads.txt` in the form `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
- [ ] **Consent banner** (EEA/UK readers): add a CMP (e.g. Google-certified consent tool) before enabling personalised ads — `privacy.html#cookies` already promises this.
- [ ] **Search Console**: verify the domain, submit `sitemap.xml`, request indexing for the homepage and both guides.
- [ ] **Analytics (optional)**: add GA4 `gtag.js` to `<head>` if wanted; update the "Analytics" section of `privacy.html`.
- [ ] **Contact email**: `hello@koreacafeedit.com` currently appears in `contact.html`, `about.html`, `main.js` (mailto compose) and JSON-LD. Create the mailbox or change the address everywhere (`grep -rn 'hello@koreacafeedit.com' .`).
- [ ] **OG image**: OG tags currently use the hero/cover WebP; for best link previews add a 1200×630 JPG and point `og:image` at it.
- [ ] **Test after launch**: Settings → "Test live URL" or fetch as Google; confirm `noindex` is gone from the served HTML.

---

## Publishing a new guide (how the automatic linking works)

1. Add `articles/<slug>.html` (copy the head/header/footer from an existing article; keep `data-root="../"`, the noindex tag and the `SITE_URL` placeholder comment).
2. Add one entry to **`SITE_ARTICLES`** at the top of `assets/main.js`:
   ```js
   {
     slug: 'new-guide.html',
     category: 'tea',                // culture | desserts | tea | coffee
     categoryLabel: 'Tea & Tradition',
     kicker: 'Short kicker',
     title: 'Full article title',
     shortTitle: 'Short title for lists',
     excerpt: 'One or two sentences for search and cards.',
     image: 'images/your-image.webp',
     imageAlt: 'Describe the photo',
     date: '2026-12-30T09:00:00+09:00',
     displayDate: '30 December 2026',
     readTime: '10 min read'
   }
   ```
3. Add a card to the homepage `#notesGrid` in `index.html` (with `data-category="tea"` etc.) and, if you want it in the hero/feature blocks, update those manually.

What updates **automatically** without touching older articles:
- The **"Keep reading" related grid** at the foot of every article (`data-related-auto`) — same-category first, then newest, excluding the current page, up to 3.
- **Search** results and topic counts (`data-topic-count`) and the Latest guides lists (`data-latest-list`) and guide count words (`data-guide-count`).
- The homepage filter tabs work off `data-category` on `#notesGrid` cards; header/mobile menu links use `index.html?cat=<category>#notes`. Available categories: `culture`, `desserts`, `tea`, `coffee`. An empty category shows a friendly "on the way" message.

There is **no newsletter form** (front-end-only subscribe forms that trick readers are deliberately omitted) and **no comment section** (spam / ad-click dilution risk).

---

## Design notes

- **Palette:** linen cream `#F7F1E6`, paper `#FFFDF8`, sand `#ECE0CD`, espresso ink `#241A13`, sepia gold `#A2703A`, dark roast brown `#6C4F38` — a warm, cosy magazine tone, deliberately different from site 1 (dark travel), site 2 (porcelain/terracotta/sage), site 3 (coast slate blue) and site 4 (oatmeal/gochujang).
- **Type:** Lora (display serif + italics) with Inter (UI/body), Google Fonts with `display=swap` and system fallbacks.
- **Layout:** two-column editorial hero with an "In this issue" card, premise strip, filterable 2-up article grid, Editor's pick feature, four-move café ritual band, ad band (reserved), Topic Explorer; sticky article rail with TOC highlight, reserved ad slot and reading cards; mobile 390 px layout with slide-in menu and in-page TOC.
- **Performance:** WebP images 31–495 KB, lazy loading below the fold, no JS libraries, inline SVG icons, CSS-only animations.
- **Accessibility:** skip link, focus-visible outlines, aria labels, `prefers-reduced-motion`, semantic landmarks, alt text on every image.
- **SEO / AdSense readiness:** unique titles/descriptions, canonical, Open Graph/Twitter cards, Article + BreadcrumbList + FAQPage + WebSite/Organization JSON-LD, clean ad-slot whitespace, privacy/cookies, terms, about, contact, 404, ads.txt, sitemap, robots.
- **Content guardrails:** every guide says it is general cultural/food information, not legal, medical or dietary advice; no sponsored claims; footers state the site is independent and not affiliated with any café chain, bakery or brand.

## Photos

28 real photographs (no AI images): 18 **CC0** photos from StockSnap.io plus 10 from Wikimedia Commons (4 CC0 / public domain, 6 CC BY or CC BY-SA — all credits and licence links in [`ASSET_CREDITS.md`](ASSET_CREDITS.md)). Downloaded at full resolution and converted to WebP (long edge 1600 px; portrait 1200 px). No watermarks, no close-up faces, no brand close-ups. Photographer credits appear in the captions and in the credit table.

## Tested

Automated verification: `scripts/cafe_site_test.py` — **72/72 passed**.

Local render (Playwright/Chromium) at 1280×900 and 390×844: all internal links, category tabs and `?cat=` deep links, search, related-articles auto-fill, latest list, topic counts, mobile menu, contact form validation, no console errors, no horizontal overflow, all images `naturalWidth > 0`, `noindex` present on every page. Preview captures: `downloads/site5-home-preview.png` and `downloads/site5-article-preview.png` (plus desktop/mobile shots in `tmp/cafe/shots/`).
