# Remaining Business Information, Assets & Operational Dependencies

*Updated 18 December 2026 (Phase 3).*

Nothing below was invented on the site. Where information is missing, the site either omits it or points guests to the booking engine or phone.

## A. Needed before launch

| # | Item | Property | Why / how it is used |
|---|---|---|---|
| 1 | **Final domain name** | Collection | Then run `node tools/set-domain.js https://…`; it updates canonicals, social tags, JSON-LD, sitemap, robots and config |
| 2 | **Email address for guest enquiries** | Golf | Add to `config.js`; the prepared enquiry form then appears automatically |
| 3 | **Email address for guest enquiries** | Kimi | Same as above |
| 4 | Is +250 796 836 423 on WhatsApp? | Golf | If yes, add `whatsapp: "250796836423"` to config |
| 5 | Is +250 792 864 354 on WhatsApp? | Kimi | If yes, add `whatsapp: "250792864354"` to config |
| 6 | **Which Lodge email should guests use?** The website shows `booking@eagleviewrwanda.com`, but the Lodge's Cloudbeds account lists `eagleviewkigali@gmail.com` | Lodge | Confirm one; update `config.js` if needed |
| 7 | Owners confirm the four booking accounts are current (all verified live on 18 Dec 2026, correct property names) | All | Avoids sending guests to an old account |
| 8 | Approval of all copy (adapted from the existing websites) | All | Brand sign-off |
| 9 | **Legal pages:** privacy policy, terms, cancellation policy (Collection-level or per property) | All | None on the new site. The Lodge's old site has its own pages |

## B. Brand assets

| # | Item | Notes |
|---|---|---|
| 10 | **Eagle View Collection master logo** (SVG) | None exists. The site uses a typographic wordmark; the favicon is an "E" monogram placeholder |
| 11 | Vector or high-resolution logos for Golf and Kimi | Only 300×90 px PNGs exist |
| 12 | Vector Lodge and Farm logos | The PNGs are usable, but SVG is preferred. (Logos are stored in `assets/img/brand/` but not shown on pages; `farm-logo.png` is 781 KB and should be optimised if used) |
| 13 | Prescribed brand colours or typefaces, if any | The current palette comes from each property's photography |

## C. Content gaps

| # | Item | Property |
|---|---|---|
| 14 | Room / apartment types, occupancy, sizes, bed types | Golf, Kimi (Farm: occupancy and size) |
| 15 | Long-stay or monthly terms | Kimi |
| 16 | Does Golf offer golf access, memberships, packages or fitness? (The logo says "Access to golf, fitness, community") | Golf |
| 17 | Restaurant, bar or breakfast details and hours | Golf, Kimi |
| 18 | Check in and check out times | Farm, Golf, Kimi (Lodge confirmed: 14:00 / 12:00) |
| 19 | Rates for display, if wanted (Farm's old site lists $100 / Frw 100,000 per night; not shown) | Farm, others |
| 20 | Package prices and current seasonal offers (festive 2026, mango season) | Farm |
| 21 | Lodge elevation: the old site says "5000 feet (1,369 m)", which is inconsistent | Lodge |
| 22 | Correct spelling: "Mirayi" or "Miraye/Míraye" | Farm |
| 23 | Farm exact address or GPS pin (the map link is currently a search; structured data omits coordinates) | Farm |
| 24 | Social accounts for Golf and Kimi, if any (Lodge done: Instagram, Facebook, YouTube, X) | Golf, Kimi |
| 25 | Recent guest reviews, with permission to quote (current Lodge quotes are from 2022; none for the others) | All |
| 26 | Status of the Farm summer day camp, school visits, healthy menu retreat and "coming soon" facilities | Farm |
| 27 | A short ownership or founding story for the Collection, if desired | Collection |

## D. Photography & media

| # | Item |
|---|---|
| 28 | **Professional photo shoot for Eagle View Kimi.** All available photos are flat, wide-angle interiors (max 1600 px; booking-engine room photos only 480 px). Suggested shots: exterior at dusk, the art gallery, an apartment styled for living, the pool in good light, Kimihurura streets |
| 29 | Higher-resolution originals for Golf (current files 1024–1366 px) |
| 30 | A Golf photo showing the golf course from the property (only one balcony shot exists) |
| 31 | Lodge restaurant interior, patio deck and event photos. About 40 professional 2025 Lodge photos are unused in the Lodge's WordPress library and could be added |
| 32 | Optional: short videos for Lodge, Golf and Kimi (none exist) |
| 33 | Photographer credits and usage rights (e.g. "EVA©Jonagraphe" and the 2025 "EVLodge" shoot) |

## E. Technical decisions

| # | Item |
|---|---|
| 34 | Form backend approval (PHP mail on the server or a form service), plus SMTP credentials. Not needed for the current email/WhatsApp approach |
| 35 | Hosting for the central site |
| 36 | Analytics tool and cookie-consent requirement (none added) |

## F. Operational dependencies (complete list)

These are the things the live site depends on, and who needs to act.

| Dependency | Owner | Risk if neglected | Where it lives |
|---|---|---|---|
| **Cloudbeds account** (Lodge bookings) | Lodge | Book buttons lead to a dead or wrong page | `config.js` → `lodge.book` |
| **Secure Bookings / Hotel Link accounts** (Farm, Golf, Kimi: three separate IDs) | Each property | Same as above | `config.js` → `farm/golf/kimi.book` |
| **Property phone numbers** (call links, mobile bar) | Each property | Calls fail | `config.js` → `phone` |
| **Lodge and Farm mailboxes** (enquiries arrive as ordinary emails) | Lodge, Farm | Unanswered enquiries | `config.js` → `email` |
| **Lodge and Farm WhatsApp numbers** | Lodge, Farm | Unanswered WhatsApp enquiries | `config.js` → `whatsapp` |
| **Someone monitoring enquiries** daily (the site says "confirmed only when the team replies") | Each property | Guests wait without a reply | Process |
| **Final domain + `tools/set-domain.js` run** | Collection | Canonicals and share links point at the placeholder | `tools/set-domain.js` |
| **301 redirects from the four old domains** (map key old URLs to `/lodge/`, `/farm/#packages`, etc.) | Collection / hosting | Lost search traffic, broken old links | Hosting / DNS (not touched) |
| **Google Search Console** verification and sitemap submission | Collection | Slower indexing | `sitemap.xml` |
| **Google Fonts** (Cormorant Garamond, Jost) loaded from Google | Collection | Fallback fonts if blocked; can be self-hosted | page `<head>` |
| **Map links** (Google Maps) | Each property | Wrong pin | `config.js` → `map` |
| **Social accounts** linked (Lodge: Instagram, Facebook, YouTube, X; Farm: Instagram) | Lodge, Farm | Dead social links | page footers and contact lists |
| **Do not deploy** `_source-assets/`, `_qa/`, `tools/` | Whoever deploys | Large files and internal material made public (robots.txt also disallows them) | project folders |
| **Cloudbeds blocks automated browsers** | Collection | Uptime or link monitors will falsely report the Lodge engine as broken | Monitoring setup |
| **Seasonal content** (packages, events, "coming soon" items) needs periodic review | Lodge, Farm | Outdated offers shown | HTML pages |
