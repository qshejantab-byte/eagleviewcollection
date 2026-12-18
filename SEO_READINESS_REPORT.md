# SEO Readiness Report

**Date:** 18 December 2026
**Domain status:** final domain not decided. Every absolute URL uses the placeholder `https://www.eagleviewcollection.example`, and one command replaces it everywhere (see section 3).

## 1. What each page now has

| Item | Implementation |
|---|---|
| Title | Unique, 52–56 characters, "Property \| What it is" (no dashes) |
| Meta description | Unique, 131–157 characters |
| Canonical | `<link rel="canonical">` with absolute URL (`/`, `/lodge/`, `/farm/`, `/golf/`, `/kimi/`) |
| Open Graph | `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` (+ width, height, alt) |
| X / Twitter | `twitter:card = summary_large_image` (uses the Open Graph tags) |
| Share images | Dedicated 1200×630 JPEGs in `assets/img/share/` (70–120 KB), from full-resolution originals. JPEG, because WebP previews are not reliable on every platform |
| Structured data | JSON-LD per page (below) |
| Icons | SVG favicon, 180 px Apple touch icon, `theme-color` per property palette |
| Language | `<html lang="en">` |

## 2. Structured data (verified facts only)

| Page | Type | Contents |
|---|---|---|
| `/` | `Organization` | Eagle View Collection, url, `subOrganization` → the four properties (by `@id`) |
| `/lodge/` | `LodgingBusiness` | Name, description, url, image, phone, email, address (KK 30, Rebero, Kigali, RW), check-in 14:00, check-out 12:00, map, amenities (restaurant, bar, room service, free WiFi, garden, terrace), `sameAs` (Instagram, Facebook, YouTube, X), parent organization |
| `/farm/` | `LodgingBusiness` | Name, description, url, image, phone, email, address (Bugesera, RW), `sameAs` Instagram, parent organization |
| `/golf/` | `Hotel` | Name, description, url, image, phone, address (23 KG 565 Street, Kacyiru), geo coordinates from the property's own map link, free parking, parent organization |
| `/kimi/` | `Hotel` | Name, description, url, image, phone, address (KG 621 Street, Kimihurura), geo coordinates from the property's own map link, amenities (breakfast included, free WiFi, swimming pool, secure parking), parent organization |

**Deliberately omitted:**
- prices, star ratings, review ratings and room offers (none verified)
- Farm geo coordinates (no exact location published)
- old domains in `sameAs` (they will redirect here)

All JSON-LD parses (tested), and no text value contains a dash.

## 3. Setting the final domain
```
node tools/set-domain.js https://www.your-final-domain.com
```
- **What it updates:** canonical tags, Open Graph URLs and images, JSON-LD, `sitemap.xml`, `robots.txt` and `config.js` (51 replacements).
- **Safety:** it rejects malformed input and can be re-run to change the domain again.
- **Tested** on a copy: zero placeholders left.

## 4. Crawl files
- **`sitemap.xml`:** the five pages.
- **`robots.txt`:** allows the site; disallows `/_source-assets/`, `/_qa/` and `/tools/` (which should not be deployed anyway); points to the sitemap.

## 5. Content signals (already in place, re-verified)
- **Headings:** one `h1` per page, sections in `h2`, sub-items in `h3`. Heading order passes axe on all pages.
- **Images:** descriptive `alt` text on all content images (no dashes); decorative images use `alt=""`.
- **Links:** all internal links relative and resolving (130 automated checks).

## 6. Remaining before launch
1. Run `set-domain.js` with the final domain.
2. Set up 301 redirects from the old domains, mapping key old URLs:
   - `eagleviewrwanda.com/lodging/*` → `/lodge/#stay`
   - `eagleviewrwanda.com/restaurants/` → `/lodge/#restaurant`
   - `eagleviewfarm.rw/packages` → `/farm/#packages`
   - `eagleviewfarm.rw/experiences` → `/farm/#experiences`
   - …and so on.
3. Verify the domain in Google Search Console and submit the sitemap.
4. Optional: once the language is decided, add `hreflang` for French or Kinyarwanda versions.
5. Optional: test the share previews with each platform's debugger once live.
