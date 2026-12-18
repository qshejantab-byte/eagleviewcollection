# Testing Report

> This file records Phase 1 results. For current results (25/25 layout, 77/77 interaction, 0 accessibility violations), see [PHASE_02_REPORT.md](PHASE_02_REPORT.md).

**Date:** 18 December 2026
**Environment:** local XAMPP Apache (`http://localhost/eaglieview/`), Google Chrome (headless, driven by Puppeteer)
**Scope:** all five pages: `/`, `/lodge/`, `/farm/`, `/golf/`, `/kimi/`

## 1. Layout matrix: 25 page × width runs

Each run loads the page, scrolls the full length, waits for every image to decode, then checks:

- horizontal overflow (`scrollWidth > clientWidth`)
- elements extending past the viewport
- broken images
- console errors, page errors, failed requests and HTTP ≥ 400 responses

| Page | 1440 | 1024 | 768 | 430 | 390 |
|---|---|---|---|---|---|
| `/` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/lodge/` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/farm/` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/golf/` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/kimi/` | ✅ | ✅ | ✅ | ✅ | ✅ |

**Result: 25/25.** No overflow, no broken images, no console errors and no failed requests.

Full-page screenshots were reviewed by eye at 1440 px and 390 px for every page.

## 2. Interaction tests: 65/65 passed

| Area | Checks |
|---|---|
| Links | Every internal link and gallery image returns 200. All `#anchor` links resolve. No placeholder `href="#"` remains after JavaScript runs |
| Booking | Every `data-book` link equals the URL in `config.js` and opens in a new tab. The reservation dialog lists exactly the 4 property engines |
| Menu | Opens; focus moves into the menu; Escape closes it; focus returns to the Menu button |
| Dialogs | Reservation dialog and lightbox open, and close with Escape. Lightbox arrow keys move between images |
| Hero | Slide buttons switch slides |
| Lodge | Room filter (Studios shows 3; All restores 9). The table-request form expands |
| Enquiry forms | Required fields block empty submission. A valid form builds a `mailto:booking@eagleviewrwanda.com` link with the guest's details, or a `wa.me/250783073921` link. The "confirmed only when the team replies" message appears |
| Farm | Video Pause button pauses the video. Hovering an experience swaps its image |
| Kimi | Tabs switch with arrow keys; focus follows the tab |
| Keyboard | The first Tab reaches "Skip to content". The focus outline is visible (`solid`, accent colour) |
| Reduced motion | With `prefers-reduced-motion: reduce`, the background video starts paused, every reveal element is fully visible, and slideshow and transitions are disabled |
| Errors | No JavaScript errors during the whole run |

## 3. External booking engines (checked 18 Dec 2026)

| Property | URL | Result |
|---|---|---|
| Lodge | us2.cloudbeds.com/reservation/5bEF9n | 200 — "Eagle View Lodge - Kigali, Rwanda - Book Now" |
| Farm | book.securebookings.net/roomrate?id=048fb51f-… | 200 — "Eagle View Farm & Lake Retreat, Rwanda - Book Online" |
| Golf | book.securebookings.net/roomrate?id=8014d34f-… | 200 — "Eagle View Golf, Rwanda - Book Online" |
| Kimi | book.securebookings.net/roomrate?id=7650189a-… | 200 — "Eagle View Kimi Appart Hotel, Rwanda - Book Online" |

No test bookings were made.

## 4. Issues found and fixed during testing

1. **Golf "Unhurried days" text was unreadable.** The section's background and accent shared the same variable, giving pale text on a pale background. Fixed with an explicit teal background.
2. **Golf and Kimi galleries left an orphan tile.** Grid counts were rebalanced: one near-duplicate image was removed, and a `wide` tile was added.
3. **Lodge native date pickers rendered dark-on-dark.** Added `color-scheme: dark` to the Lodge theme.
4. **Farm hero header had low contrast** over bright sky frames in the video. The top gradient was strengthened.
5. **Farm photo caption claimed "Lake Mirayi" without verification.** Removed; the alt text is now neutral.
6. **Footer columns wrapped unevenly** (3 + 1). Changed to a 2 × 2 grid.

## 5. Not tested / limitations (stated honestly)

- **Browsers and devices:** only Chromium was tested. Safari (iOS/macOS) and Firefox were not, and no real phones or tablets were used. These need manual checks before launch, especially Safari `<dialog>` and video autoplay.
- **Assistive technology:** no screen reader (VoiceOver/NVDA) testing was done. Semantics, labels and keyboard paths were checked programmatically only.
- **Lighthouse:** no Lighthouse or performance audit was run.
- **Outbound actions:** actually sending email or WhatsApp messages, and completing bookings on the external engines, were not tested.
- **Image sharpness:** Golf and Kimi images are 800–1366 px, so they are slightly soft on large desktop screens (see REQUIRED_INFORMATION.md, item 27).
- **Video:** the Farm hero video (5.4 MB) autoplays on mobile data. Consider a smaller mobile version or poster-only on small screens.
