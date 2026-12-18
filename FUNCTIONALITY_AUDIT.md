# Functionality Audit

**Date:** 18 December 2026
**Method:** each page was loaded in Chrome (headless, via Puppeteer) and every link, button and form field was inventoried after JavaScript ran. Each was checked for an empty or placeholder target, missing accessible name, missing label, unsafe new-tab link, malformed `tel:`/`mailto:` link and missing in-page anchor. Each guest journey below was then exercised by automated tests (130 checks in total; see section 4).

## 1. Guest actions inventoried

| Page | In-page anchors | Internal pages | Booking engine | Call | Email | Map | Social | Forms |
|---|---|---|---|---|---|---|---|---|
| `/` | 8 | 21 | 8 (all 4 properties) | 8 | 2 | – | – | – |
| `/lodge/` | 13 | 14 | 10 | 8 | 2 | 1 | 7 | Table request, Room enquiry |
| `/farm/` | 13 | 21 | 10 | 7 | 2 | – | 2 | Stay enquiry |
| `/golf/` | 12 | 23 | 9 | 8 | – | 1 | – | Stay enquiry (dormant) |
| `/kimi/` | 11 | 21 | 9 | 8 | – | 1 | – | Stay enquiry (dormant) |

**Inventory result:**
- no dead or `#` links
- no unnamed links or buttons
- no unlabelled fields
- every new-tab link has `rel="noopener"`
- all `tel:` and `mailto:` links are well formed
- every anchor target exists
- exactly one `h1` per page

## 2. Journeys tested

| Journey | Result |
|---|---|
| Discover each property from the homepage (hero index, intro index, chapters, finder, menu) | ✅ |
| Explore accommodation (Lodge room rail with filters and arrows, galleries with lightbox) | ✅ |
| Explore experiences and packages (Farm experiences with image swap, packages) | ✅ |
| Find contact information (contact lists, footers, reservation dialog) | ✅ |
| Open the correct booking engine from every booking button | ✅ (all links come from `config.js`; see BOOKING_AND_ENQUIRY_REPORT.md) |
| Restaurant table request (Lodge) | ✅ |
| General enquiry by email or WhatsApp (Lodge, Farm) | ✅ |
| Navigate between the four properties (desktop nav "Collection" link, full menu, "Also in Eagle View Collection" strip, footers) | ✅ |
| Mobile booking and calling bar (property pages) | ✅ appears after the hero, books the right property, steps aside over the booking section and footer |
| Return to the Collection homepage (header nav, menu, footers) | ✅ |
| Keyboard use (skip link, menu with Escape and focus return, dialogs, lightbox arrows, tabs with arrow keys, visible focus) | ✅ |
| Reduced motion (all motion off, content visible, video paused) | ✅ |

## 3. Defects found and fixed in this phase

| Defect | Impact | Fix |
|---|---|---|
| **Date fields accepted past dates** in all enquiry forms | A guest could send a request for a date already gone | Every date field gets `min` = the guest's local date; validated by test |
| **Lodge table form phone validation did nothing.** Since Chrome 112, `pattern` uses the regex `v` flag, under which the unescaped `(` `)` in `[0-9 +()]` made the pattern invalid, so Chrome silently ignored it | Any text accepted as a phone number | Pattern simplified to `[+]?[0-9 ]{7,20}`. Letters and dashed numbers are now rejected; international and local formats are accepted |
| **No booking path on mobile homepage** after the hero (header Reserve button is hidden on phones) | Phone visitors had to find the menu or scroll to the end | A homepage mobile bar "Reserve a stay" opens the four-property reservation panel; it steps aside over the closing section and footer |
| **The `hidden` attribute could fail** on elements with their own `display` (`.btn`, `.form`) | Hidden controls would still show | Global `[hidden] { display: none !important; }` |
| **No favicon** | Missing-file request on every page; blank browser tab icon | SVG favicon plus Apple touch icon (ink "E" monogram in the Collection serif) |
| **Golf and Kimi had no enquiry path** besides phone | Correct while no email or WhatsApp is confirmed, but not ready to switch on | Dormant forms added; they appear automatically once `config.js` has a confirmed channel (tested) |

## 4. Automated checks (final code)

| Suite | Result |
|---|---|
| Layout: 5 pages × 1440/1024/768/430/390 (overflow, broken images, console errors, failed requests) | **25/25 clean** |
| Interaction suite (Phase 2) | **77/77** |
| Phase 3 suite: validation, dormant forms, homepage bar, SEO metadata, sitemap, robots, icons | **53/53** |
| Accessibility: axe-core WCAG 2.1 AA, 5 pages × desktop/mobile | **0 violations** |
| Dash audit: all text, attributes, metadata, JSON-LD and JS messages | **0** |

## 5. Not tested (stated honestly)
- Safari, Firefox, real phones and tablets, and screen readers: not performed.
- Actually sending email or WhatsApp messages: the composed links were verified, but nothing was sent.
- Completing a booking on any external engine: not done, by instruction.
