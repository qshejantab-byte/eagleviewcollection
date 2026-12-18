# Eagle View Collection — Architecture

## Stack
HTML5, CSS3 and vanilla JavaScript. No framework, no build step and no npm dependencies at runtime. Pages are plain static files: drop the folder on any web server (Apache/XAMPP locally) and it works.

## Folder structure

```
/                       index.html — Collection homepage
/lodge/index.html       Eagle View Lodge
/farm/index.html        Eagle View Farm
/golf/index.html        Eagle View Golf
/kimi/index.html        Eagle View Kimi
/assets/
  css/style.css         Shared design system (tokens, header, menu, buttons, gallery, forms, dialogs, footer)
  css/home.css          Homepage-only layout
  css/lodge.css …       One small theme file per property (colours + its own layouts)
  js/config.js          ★ Single source of truth: domain, booking URLs, phones, emails, maps
  js/main.js            All behaviour (about 200 lines)
  img/{lodge,farm,golf,kimi}/   WebP from the originals, sized to display (1000–1800 px)
  img/brand/            Property logos (PNG, as supplied)
  video/farm-hero.mp4   Desktop: 20 s, 1600 px, 4.6 MB (subtitle band cropped from the original)
  video/farm-hero-sm.mp4  Mobile (≤760 px): 854 px, 1.2 MB
  img/share/            1200×630 JPEG social share images (one per page)
  img/brand/favicon.svg, apple-touch-icon.png
/sitemap.xml, /robots.txt   Crawl files (placeholder domain until set)
/tools/set-domain.js    One command to set the final domain everywhere. Do not deploy
/_source-assets/        Full-resolution originals as downloaded — do not deploy
/_qa/screenshots/       Review screenshots — do not deploy
```

URLs match the planned structure: `/`, `/lodge/`, `/farm/`, `/golf/`, `/kimi/`. All internal links are relative, so the site works under any domain or sub-folder.

## Configuration: `assets/js/config.js`
- `EV.domain`: placeholder `https://www.eagleviewcollection.example`. Replace once decided. No page hard-codes a domain.
- `EV.properties.<key>`: `book`, `phone`, `whatsapp`, `email`, `map` for each property.

HTML elements use data attributes and `main.js` fills the real link:

| Attribute | Becomes |
|---|---|
| `data-book="farm"` | That property's booking engine (opens in a new tab) |
| `data-tel="farm"` | `tel:` link |
| `data-mail="farm"` | `mailto:` link |
| `data-wa="farm"` | WhatsApp link |
| `data-map="farm"` | Google Maps link |

Changing a booking link in `config.js` updates every button on every page.

## Design system
- **Tokens** on `:root`: `--bg --fg --muted --line --accent --panel --serif --sans --display --gut --max --sec`.
- **Themes:** each page sets `<body class="t-lodge">` (and so on), which only redefines tokens. Shared components automatically take on each property's identity.
  - **Collection:** linen and ink, clay accent. Editorial and calm.
  - **Lodge:** nocturnal dark, warm brass. Built around the Kigali night view.
  - **Farm:** earth and linen, rust accent. Video hero, dark "culture" band.
  - **Golf:** sun-washed sandstone, pool teal. Bright and airy.
  - **Kimi:** gallery white, cobalt. Sans-serif display type; urban and modern.
- **Type:** Cormorant Garamond (display serif) and Jost (geometric sans), via Google Fonts.
- **Layouts differ per property on purpose.** Shared parts are the header, menu, buttons, mosaic, forms, dialogs and footer.

## Behaviour: `main.js`
- **Header:** turns solid on scroll.
- **Menu:** full-screen; Escape closes it and focus returns to the menu button.
- **Reservation dialog:** lists the four properties, each linking to **its own** booking engine. It is not a combined booking engine.
- **Smaller interactions:**
  - scroll reveal, disabled when reduced motion is on
  - hero slideshow
  - room filters
  - accessible tabs (arrow keys)
  - hover/focus image swap
  - lightbox (arrow keys, Escape)
  - video pause button
- **Property-page extras:**
  - previous/next controls on the room rail
  - mobile booking bar (`.mbar`), shown after the hero
  - "Also in Eagle View Collection" strip (`.more`)
  - page content made `inert` while the menu is open
- **SEO head block** (between `<!-- SEO -->` markers in each page): canonical, Open Graph, X card, icons, theme colour and JSON-LD.
- **Enquiry forms are config-driven.** Each form shows only the channels its property has in `config.js` (`email`, `whatsapp`) and stays hidden if it has none. Golf and Kimi forms are therefore present but dormant.
- **Enquiry forms (Lodge, Farm):**
  - validate, then open a pre-filled **email** or **WhatsApp** message to the property
  - the page then says the request is confirmed only when the team replies
  - nothing is stored or "submitted"

## Booking strategy
Each property keeps its existing, verified engine: Lodge on Cloudbeds; Farm, Golf and Kimi on Secure Bookings (separate accounts). The site deep-links to these engines and never shows prices or availability itself.

## Next steps (need decisions or credentials)
1. **Domain:** set `EV.domain`, then add `<link rel="canonical">` and absolute `og:image` URLs per page.
2. **Redirects:** add 301 redirects from the old domains, e.g. `eagleviewrwanda.com/*` → `/lodge/`, `eagleviewfarm.rw/*` → `/farm/`.
3. **Form backend (optional):** a small PHP mail endpoint (XAMPP-compatible) or a form service. This needs approval and SMTP credentials. Update only the form submit handler.
4. **Golf/Kimi enquiry forms:** once an email or WhatsApp number is confirmed, fill `email`/`whatsapp` in `config.js` and copy the Lodge form block.
5. **Analytics and consent:** not added. Decide on a tool first.
6. **Performance:** consider WebP/AVIF versions and self-hosted fonts.
