# Eagle View Collection — Creative Foundation

This is the approved creative DNA, recorded at the start of Phase 2. Any later work should refine within it, not replace it.

## 1. Collection identity
- **Idea:** "Four houses, one way of seeing." The Collection is editorial and calm, and it never overshadows the properties.
- **Master brand:** a typographic wordmark — "Eagle View" set in Cormorant Garamond, with a small spaced-caps line "COLLECTION · RWANDA" beneath. It is a placeholder until a real logo exists.
- **Voice:** short, sensory, factual. Copy comes from each property's own material; nothing is invented.
- **Copy rule (sitewide):** no hyphen or dash characters (‐ ‑ – —, or "-") anywhere in guest-facing content. That includes headings, body text, labels, buttons, captions, alt text, `aria-label`s, page titles, meta descriptions, and messages produced by JavaScript. Use commas, colons, full stops, "to" or "·" instead, and write compounds open ("high speed WiFi", "check in"). Code, URLs, file paths and CSS/JS syntax are exempt.
- **Booking principle:** every property books directly through its own engine. The Collection never pretends to be one combined hotel.

## 2. Tokens

Every theme redefines the same small set of variables. The shared components never hard-code colour.

| Token | Collection | Lodge | Farm | Golf | Kimi |
|---|---|---|---|---|---|
| `--bg` | `#f3efe7` linen | `#101412` night | `#f1ebdf` linen | `#f7f2e9` sandstone | `#fbfaf7` gallery white |
| `--fg` | `#191713` ink | `#ece6da` bone | `#24291f` moss ink | `#1d2a2d` deep teal ink | `#13161c` graphite |
| `--accent` | `#9a5636` clay | `#c9a066` brass | `#8c5223` rust | `#226d7b` pool teal | `#2846c0` cobalt |
| `--panel` | `#e9e2d5` | `#181d1a` | `#e5dcc8` | `#ece3d3` | `#f0eee8` |
| Display font | serif | serif + brass italics | serif | serif, very large hero | **sans** (Jost), serif italics as accent |

Shared tokens:

| Token | Value |
|---|---|
| `--gut` (side gutter) | `clamp(16px, 4.5vw, 64px)` |
| `--sec` (section rhythm) | `clamp(72px, 11vw, 160px)` |
| `--max` (content width) | `1360px` |
| `--ease` | `cubic-bezier(.2, .7, .1, 1)`, a slow, confident ease-out |

## 3. Typography
- **Typefaces:** Cormorant Garamond (display; italics carry emotion — "*Collection*", "*view of Kigali*") and Jost (body at weight 300, UI in spaced capitals).
- **Hierarchy:**

| Element | Size |
|---|---|
| Eyebrow | 0.72rem caps, 0.26em tracking, accent colour |
| h1 | up to 8.5rem |
| h2 | up to 4.6rem |
| Lead | 1.5–2.3rem serif |
| Body | 17px, line-height 1.7 |
| Meta | 0.72rem caps |

- **Pattern:** headlines pair roman with an italic phrase ("Nine rooms, *each its own story*").

## 4. Photography & composition
- Only authentic property photography is used; no stock or AI imagery.
- **Compositions:**
  - full-bleed heroes with a top and bottom gradient for legibility
  - main image with an overlapping inset (homepage chapters)
  - asymmetric image pairs (Kimi, Inyambo, Lodge intro)
  - dense mosaics with a lightbox
  - horizontal room rail
  - a single full-bleed "pause" image (Lodge penthouse)
- Images are cropped with `object-fit: cover` and fixed aspect ratios: 4:5 portrait, 3:2 and 16:10 landscape.

## 5. Layout principles
- Generous whitespace and section rhythm set by `--sec`. Content is left-aligned and editorial; centring is used only for statements and closing calls to action.
- Split layouts (1fr / 1.35fr) alternate the image side.
- Hairline rules (`--line`) structure lists: facts, contacts, menus, experiences.
- Band colours mark chapters: Lodge night band, Farm earth band and dark culture band, Golf teal band, Kimi graphite neighbourhood band, Lodge bone-coloured art band.

## 6. Motion & interaction language
- **Reveal:** content rises 28px and fades in over about 1 s with `--ease`, staggered 0.12 s.
- **Hero:** text rises in on load. The homepage slideshow cross-fades over 1.8 s with a slow 9 s Ken Burns zoom, and progress lines fill under the place index.
- **Hover:**
  - links: underline contracts
  - buttons: fill turns accent
  - mosaics: image scales to 1.04
  - menu: property names shift 10px
  - lists: rows indent
- **Image swap on hover/focus:** used for the menu, homepage finder and Farm experiences.
- **Overlays:** the full-screen menu, reservation dialog and lightbox are all Escape-closable.
- **Reduced motion:** all motion off, content fully visible, video paused.

## 7. Navigation & shared components
- Fixed header, transparent over heroes and solid on scroll. It holds the wordmark, property nav, a Reserve/Book button and Menu.
- Full-screen menu listing all four properties (numbered 01–04), plus page links on property pages.
- Reservation dialog listing four separate engines.
- Shared components: buttons (solid / line / light / ghost), facts list, mosaic, rail, filters, tabs, enquiry form, footer.

## 8. Property personalities

| Property | Personality | Signature moments |
|---|---|---|
| **Lodge** | Nocturnal, warm, artistic, African bohemian | Kigali-at-night hero; brass italics; nine-room rail; penthouse "pause" image; bone-coloured art band |
| **Farm** | Earthy, natural, cinematic, culturally grounded | Video hero; "Stay longer. *Walk slower.* Breathe deeper."; four-element strip; dark Inyambo/troupe band |
| **Golf** | Bright, peaceful, refined, golf-club views | Pool-and-palms hero; balcony view of Kigali Golf Club; teal "Unhurried days" band; numbered "why guests love it" |
| **Kimi** | Contemporary, architectural, gallery-like, urban | Uppercase light sans hero over the chevron pool; cobalt statement; art pair; graphite neighbourhood tabs |
