# Image Optimisation Report

**Date:** 18 December 2026
**Principle:** same photographs, same crops, same art direction; each device now receives a copy sized for its screen, in the most efficient format it supports.

## 1. Before
- 63 photographs, each delivered as **one large WebP** (1000–2400 px wide) to every device.
- No `srcset`, `sizes`, `width` or `height`.
- Lighthouse measured **380 KB (home) and 668 KB (Farm) of wasted image bytes** on a 412 px phone.
- All four homepage slides loaded at once; the hidden menu's preview image always loaded.

## 2. The image delivery system

| Part | What it does |
|---|---|
| **Masters** | Full-size art-directed photos moved to `_source-assets/masters/<property>/`. They are not deployed |
| **`tools/images.js`** (dev only, uses `sharp`) | Creates **AVIF + WebP** copies at **480 / 800 / 1200 / 1800 / 2400 px** (never above the master's width) and rewrites each plain `<img>` into a `<picture>` |
| **Formats** | AVIF (quality 45) with WebP (quality 74) fallback. At equal measured quality (PSNR against the original), AVIF was **19–60% smaller on every test photo, 33% overall**. WebP serves browsers without AVIF |
| **`sizes`** | **Measured, not guessed:** each photo's rendered width was measured in Chrome at 390, 768, 1024, 1440 and 1920 px and written as an exact `sizes` attribute. The browser then picks the smallest copy that stays sharp on that screen's pixel density. Example (Lodge room cards): `(max-width: 480px) 85vw, (max-width: 900px) 55vw, (max-width: 1200px) 40vw, (max-width: 1600px) 30vw, 400px` |
| **`sizes="auto"`** | Added in front of the measured value on lazy images. Supporting browsers (Chrome, Edge) use the exact laid-out size; others use the measured fallback |
| **`width` / `height`** | On every photo, so space is reserved before it loads |
| **Loading priority** | Hero images are eager with `fetchpriority="high"`; every image below the fold is `loading="lazy"` with `decoding="async"` |
| **Deferred images** | Homepage slides 2–4 load after the page `load` event (`data-defer`); the menu preview image is lazy, so it loads only when the menu opens |
| **Placeholders** | A soft tone in each property's palette sits behind every photo (`color-mix` of text and background colours), so space never reads as empty white. No generic spinners |
| **Swaps and galleries** | Hover-swap images use the 1200 px copy (decoded before swapping, so no blank flash). Lightbox links open the 1800 px copy (or the largest available) |
| **Layout** | `picture { display: contents }` keeps every existing layout unchanged. Eight CSS selectors were updated to the new structure |

## 3. What each device downloads now (measured file sizes)

| Photo | Before (every device) | Phone (AVIF 800) | Tablet (AVIF 1200) | Desktop (AVIF 1800 or largest) |
|---|---|---|---|---|
| Lodge hero / homepage slide 1 | 80 KB | **10 KB** | 16 KB | 23 KB |
| Farm hero poster | 192 KB | **51 KB** | 87 KB | 87 KB |
| Homepage Farm chapter (Inyambo) | 199 KB | **66 KB** | 105 KB | 105 KB |
| Farm story photo | 183 KB | **60 KB** | 123 KB | 123 KB |
| Golf hero | 107 KB | **28 KB** | 46 KB | 46 KB |
| Kimi hero | 88 KB | **19 KB** | 28 KB | 28 KB |
| Lodge chapter / collection strip | 88 KB | **13 KB** | 26 KB | 51 KB |
| Farm "Seasons" card | 124 KB | **55 KB** | 55 KB | 55 KB |

**Per photo, phones download 55–87% less than before.** Smaller cards often need only the 480 or 800 px copy even on desktop.

**Storage:**
- 189 AVIF files (6.3 MB) and 189 WebP files (9.9 MB) are deployed.
- The production package grew from 10.8 MB to 20.3 MB on disk, because every size exists on the server.
- **Each visitor downloads far less,** since they receive only one size per photo.

## 4. Farm video and poster
- The poster is a real `<picture>` image: AVIF, responsive, `fetchpriority="high"`. A phone receives 51 KB instead of 193 KB.
- **The video downloads only after the page has finished loading.** It then fades in over the poster, so the first screen never waits for it.
  - Mobile file: 887 KB (854 px). Desktop file: 2.5 MB (1600 px), re-encoded with the same look (−42% from 4.45 MB).
- With reduced motion or Data Saver, the video is **never downloaded**; the Play button still lets a guest choose it.

## 5. How to add or change a photo
1. Put the full-size image in `_source-assets/masters/<property>/<name>.webp` (or `.jpg`/`.png`).
2. In the page, write a plain tag:
   `<img src="assets/img/<property>/<name>.webp" sizes="(max-width: 759px) 100vw, 50vw" alt="…" loading="lazy">`
3. Run `npm install` (first time only), then `npm run images`. The tag becomes a responsive `<picture>`.
4. Run `npm run build` to refresh `dist/`.

## 6. Quality check
- **Same pixels, same compositions:** the same masters, crops and art direction are used.
- **Same fidelity as before:** AVIF 45 was chosen because it matched WebP 74's measured fidelity.
- **Visual review:** viewport screenshots during scrolling (Inyambo chapter, Lodge penthouse feature, Farm rooms) show sharp images at phone size.
