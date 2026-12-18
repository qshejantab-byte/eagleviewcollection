# Phase 2 Report — Refinement & Design System

**Date:** 18 December 2026
**Scope:** refine the approved direction. No restart and no new concept.
**Creative DNA:** documented in [CREATIVE_FOUNDATION.md](CREATIVE_FOUNDATION.md).

## 1. What was inspected
All five pages at 1440, 1024, 768, 430 and 390 px, reviewed by eye from full-page screenshots. I also measured page weight and LCP, ran an accessibility audit (axe-core, WCAG 2.1 AA plus best practice), and reviewed the Farm hero video frame by frame. Each change below answers a specific weakness that was found.

## 2. Improvements and why

### Defects fixed
| Weakness found | Fix |
|---|---|
| **Farm hero video had burned-in subtitles** throughout ("…echoing across the lake", "100 tons of mango…"). They collided with the page headline | Re-encoded from the original with the subtitle band cropped off. New poster frame |
| **Tablet (768 px) was stretched mobile.** Every split stacked, images rendered about 700×875 px, and the Farm experiences picker and homepage finder lost their images | Two-column compositions now start at 760 px for splits, chapters, finder, experiences, Golf reasons, Kimi guide and mosaics. Tablet pages are 18–29% shorter and read as designed layouts |
| **Room rail was hard to use with a mouse:** 9 cards, about 3.5 visible, no controls | Previous/next buttons for mouse users, disabled at each end, reset when a filter changes. Hidden on touch devices, which swipe |
| **No booking action on mobile after the hero** (the header Book button is hidden at ≤520 px) | A slim mobile booking bar (Check availability / Call) slides up after the hero and hides over the booking section and footer. It uses each property's own engine from `config.js` |
| **Property pages were dead ends,** with weak ties to the Collection | An "Also in Eagle View Collection" strip closes each property page (the 3 other properties, with photos), and a "Collection" link was added to each property's desktop nav |
| **Menu overlay:** keyboard focus could Tab into the hidden page behind it | Page content becomes `inert` while the menu is open |
| **Image swaps flashed blank** while the next image loaded | Swap happens only after the new image has decoded |
| **Accessibility:** 5 contrast failures (small accent/muted text on panel backgrounds at 3.98–4.46:1), footer heading levels skipped, booking bar outside a landmark | Computed the smallest darkening that passes 4.5:1, keeping each hue (Farm, Golf and the homepage Farm chapter). Footer `h4` → `h3`. Bar is now an `<aside aria-label="Quick booking">` |

### Refinements to motion (within the existing language)
- **Hero text** now rises in with CSS on load instead of waiting for JavaScript, so it appears sooner and helps LCP.
- **Menu** fades in and its four properties rise in sequence (50 ms stagger).
- **Dialogs** rise in over a fading backdrop.
- **Lightbox** images cross-fade when changing.
- **Cross-page fade** between Collection and property pages (`@view-transition`, in supporting browsers; others navigate normally).
- **Button press feedback;** slightly tighter eyebrow tracking on small screens to avoid awkward wraps.
- **Reduced motion** still switches every one of these off. This is tested.

### Performance
- All web images are re-encoded as **WebP** from the full-resolution originals, sized to how each one is displayed. Images that only appear small (Farm "What you'll find", Lodge intro and art) are capped at 1000–1400 px.
- **Mobile video** (854 px, 1.2 MB) is served at ≤760 px through `<source media>`; the desktop video is 4.6 MB.
- `fetchpriority="high"` is set on hero images.
- Total images: 20 MB → 9.9 MB.

| Page (390 px mobile) | Initial load before → after | Full page before → after |
|---|---|---|
| `/` | 1226 → **649 KB** | 2870 → **1437 KB** |
| `/lodge/` | 1572 → **721 KB** | 4307 → **2062 KB** |
| `/farm/` | 5200 → **1668 KB** | 8032 → **3422 KB** |
| `/golf/` | 587 → **389 KB** | 1780 → **1579 KB** |
| `/kimi/` | 394 → **279 KB** | 1169 → **904 KB** |

At 1440 px the full pages are 1.5–2.2 MB, except Farm at 6.9 MB, which includes the 4.6 MB cinematic video. LCP is the hero text or wordmark on every page: **0.6–1.6 s on localhost** (median of repeated runs; a cold first run can read higher).

### Code
Still plain HTML, CSS and vanilla JS with no dependencies. CSS and JS total 809 lines. Unused CSS was removed (subnav, unused ratio and utility classes).

## 3. Screenshots
Full-page screenshots of all five pages at desktop (1440), tablet (768) and mobile (390) are in [`_qa/screenshots/`](_qa/screenshots/), named like `home-1440.jpg`, `lodge-390.jpg`, `farm-768.jpg`. `_qa/` is not part of the deployable site.

## 4. Test results (final code)

| Suite | Result |
|---|---|
| Layout matrix: 5 pages × 5 widths. Checks horizontal overflow, elements past the viewport, broken images, console/page errors, failed requests | **25/25 clean** |
| Interaction suite: links, booking URLs vs config, menu, Escape/focus return, inert background, reservation dialog, slideshow, room filters, rail controls, enquiry `mailto:`/WhatsApp composition, required-field blocking, honest status message, table form, video pause, image swap, lightbox (keys), tabs (arrow keys), skip link, focus outline, reduced motion, mobile booking bar (show/hide/correct engine), collection strip, mobile video source | **77/77 passed** |
| Accessibility: axe-core, WCAG 2.1 A/AA plus best practice, 5 pages × 1440/390 | **0 violations** (10/10 runs) |

## 5. Accessibility findings
- **Fixed:** the contrast, heading-order and landmark issues described above.
- **Verified:**
  - skip link
  - visible focus (2px accent outline)
  - full keyboard paths through the menu, dialogs, lightbox, tabs and filters
  - `aria-pressed`, `aria-selected`, `aria-expanded` and `aria-current` states
  - alt text on every content image
  - labelled form fields
  - background video has a pause control and is paused under reduced motion
- **Not verified:** real screen readers (VoiceOver/NVDA). Automated tools catch only part of WCAG.

## 6. Remaining defects and outstanding dependencies

### Known limitations (not fixed, by decision)
- **Browser coverage:** only Chromium was tested. Safari (iOS/macOS) and Firefox, and real phones and tablets, still need a manual pass. Watch for `<dialog>`, `inert`, video autoplay and `<source media>` support.
- **`@view-transition`** page fades work in Chromium only. Other browsers simply navigate, which is acceptable.
- **Farm desktop video** is 4.6 MB. That suits a cinematic hero on broadband but is heavy on slow desktop connections. Options: a shorter loop, or poster-only for `Save-Data`.
- **Golf and Kimi gallery images** are 800–1366 px originals, slightly soft on large screens. Higher-resolution originals are needed.
- **Lodge night hero** (`jona-15`) is 1280 px at source and soft on very large screens. A higher-resolution original is needed.
- **Golf and Kimi have no enquiry form** until an email or WhatsApp number is confirmed, so the site offers the booking engine and phone only.

### Business dependencies (unchanged; see REQUIRED_INFORMATION.md)
- Final domain
- Golf/Kimi email and WhatsApp
- Collection master logo
- Golf/Kimi room types
- Copy approval
- Legal pages
- Photography upgrades
- Form-backend approval

## 7. Status

**Complete:**
- refined Collection homepage and four property experiences
- deliberate tablet layouts
- mobile booking pathway
- cross-property navigation
- refined motion
- WebP and right-sized media
- subtitle-free Farm video
- WCAG AA automated pass
- 25/25 layout and 77/77 interaction checks

**Still needs work:**
- cross-browser and real-device testing
- screen-reader testing
- the business information and assets listed above
- final domain setup (canonical tags, absolute social images)
- an optional form backend
