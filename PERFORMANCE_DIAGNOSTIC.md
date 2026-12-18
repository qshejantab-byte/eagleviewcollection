# Performance Diagnostic

**Date:** 18 December 2026
**Scope:** all five pages
**Method:** measured, not estimated. Results are in NETWORK_TEST_REPORT.md; the image work is described in IMAGE_OPTIMISATION_REPORT.md.

## 1. How the problem was measured

| Tool | What it showed |
|---|---|
| **Lighthouse 12.2** (mobile preset), on the Apache-served site | First symptom: mobile Performance 69–70; LCP 4.6 s (home) and 5.3 s (Farm); blocking time 460–550 ms. Desktop scored 99, so this was a mobile problem |
| **Lighthouse with DevTools throttling** (real network and CPU throttling in the browser), 4 network profiles × 5 pages | The full baseline matrix (NETWORK_TEST_REPORT.md) |
| **Chrome performance trace** (4× CPU slowdown, 412 px phone viewport) | Attributed every long main-thread task to its cause |
| **Forced relayout experiment** (one CSS feature switched off at a time) | Showed whether any single CSS feature made layout slow |
| **Lighthouse diagnostics** (responsive images, offscreen images, request list, LCP element) | Listed wasted bytes per image and request priority |

**Production-like conditions.** The "before" site was frozen as a production package (`tools/build.js`) and served from a domain root, with **gzip compression and cache headers**, as `.htaccess` provides on a live Apache host. Local XAMPP has `mod_deflate` switched off; no server configuration was changed.

## 2. Baseline (before), Slow 4G mobile (Lighthouse's standard mobile profile: 150 ms RTT, 1.6 Mbps, 4× CPU)

| Page | LCP | Speed Index | Blocking time | Time to interactive | Weight | Requests |
|---|---|---|---|---|---|---|
| Home | 4.7 s | 6.7 s | 963 ms | 7.9 s | 781 KB | 16 |
| Lodge | 5.9 s | 3.7 s | 1,005 ms | 10.8 s | 1,470 KB | 20 |
| Farm | 7.2 s | 10.9 s | 993 ms | 8.8 s | 1,695 KB | 17 |
| Golf | 4.1 s | 3.4 s | 571 ms | 5.2 s | 354 KB | 12 |
| Kimi | 3.3 s | 4.0 s | 619 ms | 7.5 s | 690 KB | 18 |

CLS was 0.000 everywhere, so layout stability was already good.

## 3. Root causes (measured)

### Cause 1: photos downloaded far larger than displayed
- **No `srcset`:** every device downloaded the 1800–2400 px master.
- **Measured waste on a 412 px phone:** home **380 KB**, Farm **668 KB**. Examples:
  - `farm/harvest-hands`: 183 KB, of which 137 KB wasted
  - `farm/hero-cows`: 199 KB, of which 150 KB wasted
- **WebP only:** at equal measured quality (PSNR), AVIF was **19–60% smaller** on every test photo, **33% overall**.

### Cause 2: images nobody could see competed with the first screen
- **Homepage:** all four slideshow photos were fetched at once, three at **High** priority, although slides 2–4 appear only after 6.5, 13 and 19.5 s.
- **Hidden menu:** its preview image (81 KB) downloaded on every page view, though the menu was closed.
- **Lazy below-the-fold images near the fold** still started early on slow connections (normal browser behaviour), adding to the contention.

### Cause 3: the Farm video downloaded during the first screen
- `autoplay` with `<source>` tags started an 888 KB (mobile) / 2.5 MB (desktop) download straight away. It competed with the 193 KB poster, fonts and page images.
- **Result:** the Farm's Slow 4G LCP of 7.2 s and Speed Index of 10.9 s were the worst on the site.

### Cause 4: a forced full-page layout during script start-up (main thread)
- **The trace attributes the largest long task** to `onScroll` at `main.js` line 25.
  - The header's "has the page scrolled?" check read `scrollY` immediately as the script ran.
  - Reading a layout value while styles are pending forces the browser to lay out the **entire** long page synchronously, inside script execution.
  - **Measured: 1,904 ms of forced layout + 385 ms of style recalculation** on the throttled phone CPU.
- The Lodge rail's arrow-state check did the same on the Lodge page.

### Cause 5: first layout of very long pages
- The relayout experiment found **no single expensive CSS feature**: steady-state relayout costs only 1.5–13 ms.
- **The cost is the first layout of every section at once.** The Farm page is about 12,000 px tall; its first layout took **1,247 ms** on a throttled phone, for content far below the screen.

### Cause 6: smaller contributors
- **No text compression** on local XAMPP (`mod_deflate` off). Production `.htaccess` enables it when available; tests used gzip.
- **Fonts:** self-hosting removed the Google request in the previous phase. The two preloaded fonts (64 KB) still compete early on slow links.
- **An accessibility defect found by the same audit:** logo links had an `aria-label` not containing their visible text, which fails WCAG 2.5.3 Label in Name. Fixed.

## 4. What was not a cause
- **Layout shift:** CLS was 0.000 before any change, because images sit in CSS aspect-ratio boxes.
- **JavaScript size:** `main.js` is 13 KB, with no frameworks or third-party scripts. The cost was *what* it did at start-up, not its size.
- **Server response:** time to first byte equals the network round trip in every test; the static server adds nothing measurable.
- **Render-blocking CSS:** two small stylesheets (about 8 KB gzipped).

## 5. Fixes (detail in IMAGE_OPTIMISATION_REPORT.md)

| Cause | Fix |
|---|---|
| 1 | Every photo as **AVIF + WebP** at 480 / 800 / 1200 / 1800 / 2400 px with `srcset` and `sizes` measured from the real layout at 5 viewports, plus `width`/`height` |
| 2 | Slides 2–4 load after the page `load` event; menu preview image is lazy; non-hero images are lazy with `sizes="auto"` hints |
| 3 | Farm shows a responsive AVIF poster at once. The video has no source until the page has loaded, then fades in over the poster. It is never downloaded for reduced motion or Data Saver |
| 4 | Header and rail checks moved to the next animation frame (no forced layout during start-up) |
| 5 | `content-visibility: auto` on sections far below the screen: the browser skips their layout and paint until the guest scrolls near |
| 6 | gzip/deflate and long cache lifetimes in `.htaccess` (verified headers); brand link labels fixed |

## 6. Result after the fixes (Slow 4G, median of 3 interleaved runs; full tables in NETWORK_TEST_REPORT.md)

| Page | LCP | Usable (Interactive) | Image bytes | Score |
|---|---|---|---|---|
| Home | 4.1 → **2.0 s** | 4.2 → **2.0 s** | 729 → **68 KB** | 81 → **96** |
| Lodge | 2.9 → **1.9 s** | 3.0 → **2.0 s** | 1,488 → **147 KB** | 76 → **87** |
| Farm | 5.0 → **2.0 s** | 5.3 → **2.1 s** | 998 → **111 KB** | 67 → **81** |
| Golf | 2.9 → **2.0 s** | 3.0 → **2.0 s** | 334 → **86 KB** | 80 → **93** |
| Kimi | 2.4 → **2.0 s** | 2.4 → **2.0 s** | 586 → **71 KB** | 85 → **94** |

All five pages now meet the **LCP ≤ 2.5 s** target under Slow 4G, and CLS stays at 0.000.

**Regression checks on the final production build (all passed):**
- 25/25 layouts
- 77/77 and 53/53 interaction checks
- 0 accessibility violations (with all sections rendered)
- 0 dashes in guest copy

**Two further fixes found during regression:**
- **Homepage progress lines** animated `width` (forcing layout every frame); they now use `transform`, which is GPU-composited.
- **`favicon.ico` added** to the build: a browser opening a raw image would otherwise request it and get a 404.
