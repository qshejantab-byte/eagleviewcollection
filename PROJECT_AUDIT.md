# Eagle View Collection — Project Audit

Audit date: 18 December 2026. Sources: live inspection of the four public websites (HTML, scripts, booking widgets and image libraries).

## 1. Existing project folder

The folder `htdocs/eaglieview` was **empty**: no code, assets or configuration to preserve. The build starts from scratch. Original assets were downloaded from the live sites:

- full-resolution originals are in `_source-assets/`
- web-optimised copies are in `assets/`

## 2. Summary by property

| | Lodge | Farm | Golf | Kimi |
|---|---|---|---|---|
| Live site | eagleviewrwanda.com | eagleviewfarm.rw | eagleviewgolfkigali.com | eagleviewkimi.com |
| Platform | WordPress + Divi theme | React single-page app (Vite) | Hotel Link Solutions template (tpl035) | Hotel Link Solutions template (tpl039) |
| Booking engine | **Cloudbeds**: `us2.cloudbeds.com/reservation/5bEF9n` | **Secure Bookings**, id `048fb51f-…0fee` | **Secure Bookings**, id `8014d34f-…bce7` | **Secure Bookings**, id `7650189a-…65a0` |
| Engine verified | ✅ 200, title "Eagle View Lodge – Book Now" | ✅ 200, "Eagle View Farm & Lake Retreat" | ✅ 200, "Eagle View Golf" | ✅ 200, "Eagle View Kimi Appart Hotel" |
| Phone | +250 783 073 921 (also WhatsApp) | +250 792 869 782 (WhatsApp link on site) | +250 796 836 423 | +250 792 864 354 |
| Email | booking@eagleviewrwanda.com | info@eagleviewfarm.rw | **not published** | **not published** |
| Address | KK 30, Rebero, Kigali | Bugesera, near Lake Mirayi | 23 KG 565 St, Kacyiru | KG 621 St, Kimihurura |

Secure Bookings is the Hotel Link Solutions booking engine, so Farm, Golf and Kimi share a provider but have **separate property accounts**. Lodge uses a different provider.

## 3. Findings per property

### Eagle View Lodge
- **Identity:** "African Bohemian Lodge & Restaurant". Tagline "A breathtaking view of Kigali". Location: Rebero hillside.
- **Rooms (9), all with published descriptions:**
  - Penthouse (Jacuzzi balcony, kitchen)
  - Honeymoon Suite (concrete bathtub)
  - Master, Senior and Junior Bedrooms
  - Mini Studio
  - Studio Apartments 1 and 2
  - Family Rooms (2-bedroom, sleeps 4)
- **Check-in/out:** 2 pm / 12 pm.
- **Restaurant:** open 12 pm–10 pm, by reservation only. Three spaces: living area, balcony, patio deck. Bookings by phone, email or form.
- **Events:** art exhibitions (NP ARTS collection), brunches, year-end and New Year's Eve dinners.
- **Practical content:** taxi and transport advice, distances (CBD about 15 min, Convention Centre about 10 min, airport about 20 min).
- **Two guest reviews** quoted on site (Airbnb 2022, Booking.com 2022).
- **Photography:** a professional set by "Jonagraphe" (EVA©Jonagraphe) — night view, food, balcony — plus room photos and EVLodge 2025 shoots.

### Eagle View Farm
- **Identity:** "Eagle View Farm & Lake Retreat". "A place to dream, think and manifest". "Stay longer. Walk slower. Breathe deeper."
- **Rooms:** one room type; "every room faces the lake".
- **Experiences:**
  - Farm Tour (daily, 90 minutes)
  - Wetland Cycle Taxi Tour
  - Lake Mirayi Tour (3 hours, 10 km, return by boat)
  - Lake Cultural Walking Tour
  - School and community visits
  - Healthy Menu retreat
- **Packages:**
  - Slow Stay (3 nights −10%, 4 nights −15%)
  - Farm Escape (for 2)
  - Family Farm Experience (family of 4)
  - Seasonal: mango season and festive
- **Culture:** Inyambo cattle page, Eagle View Culture Troupe page.
- **Coming soon:** farm restaurant, movement space, spa, nature playground.
- **Video and photography:**
  - 45-second hero video (original 93 MB)
  - large professional photography set: Inyambo (23 images), troupe (34 images), rooms, lake
- **Published rate:** "$100/night internationals, Frw 100,000/night nationals". This is **not displayed** on the new site until it is confirmed.

### Eagle View Golf
- **Important:** Eagle View Golf is **accommodation**, not a golf course. It sits on a hill in Kacyiru overlooking **Kigali Golf Club**.
- **Logo tagline:** "Access to golf, fitness, community, soft luxury".
- **Verified content:**
  - 6 km from the airport, close to the Convention Centre, Niyo Arts Gallery and hospitals
  - free private parking, personalised service, tranquil ambience
  - positioned for business, golf getaways and medical travel
- **No information found on:** golf memberships, tee times, fitness facilities, room types or restaurant hours. These are **not invented** on the new site.
- **Photography:** 11 gallery images plus 4 banners (pool, terrace, food, the balcony view of the golf course).

### Eagle View Kimi Apartments
- **Name on site:** "Eagle View Kimi Appart Hotel". Location: Kimihurura.
- **Included:** breakfast, high-speed Wi-Fi, swimming pool, secure parking. There is also an on-site art gallery.
- **Content:** an excellent neighbourhood guide (walking distance and short-drive lists), used on the new site.
- **Photography:** 13 gallery images plus 4 banners (rooms, apartment living room with kitchenette, art corridor, pool from above).
- **Missing:** room or apartment types, sizes and long-stay terms.

## 4. Problems with the existing websites

1. **Four unrelated designs and platforms.** Nothing tells a guest the properties belong together, and there is no cross-promotion.
2. **Golf and Kimi:** generic template sites with almost no story. Homepage text is near-empty, a weather widget shows unrendered placeholders (`@fc_desc@`), and Golf's "Gallery" heading is followed by "[more]".
3. **Lodge:**
   - heavy WordPress/Divi pages (about 380 KB of HTML on the homepage)
   - footer copyright "2022–2023"
   - uses one Pexels stock image (`pexels-photo-3036525.jpeg`)
   - inconsistent elevation claim: "5000 feet (1,369 m)" — 5,000 ft is about 1,524 m
4. **Farm:** content is rendered client-side only (poor SEO without prerendering). The 93 MB video is served to every visitor. Inconsistent spelling: "Míraye" vs "Mirayi".
5. **Inconsistent branding:** "Eagleview" vs "Eagle View".
6. **Logos:** the Golf and Kimi logos exist only at 300×90 px.

## 5. Content preserved in the new build

All verified copy, room descriptions, experiences, packages (without prices), opening hours, check-in times, distances, reviews, neighbourhood guide, contacts, social links, and every authentic photo and video used. No stock or AI imagery is used.

## 6. Recommendations

- Keep each property's booking engine. Deep-link to it, as now; do not build a shared engine.
- Get Golf and Kimi an email address and a confirmed WhatsApp number, so their enquiry forms can be enabled like Lodge and Farm.
- Commission a master **Eagle View Collection** logo; the site currently uses a typographic wordmark.
- Request vector or high-resolution logos for all four properties.
- Gather Golf and Kimi room-type details to build room sections like the Lodge's.
- Add a form backend later (see Architecture). Until then, forms open a pre-filled email or WhatsApp message and never claim a booking.

## 7. Technical risks and dependencies

| Risk | Impact | Mitigation |
|---|---|---|
| Booking IDs change or engines move | Dead "Book" buttons on all pages | All four URLs live in one file: `assets/js/config.js` |
| Domain redirects (old domains → `/lodge/` etc.) | SEO loss if done badly | Use 301 redirects per URL. Map key old pages, e.g. `/lodging/*` → `/lodge/#stay` |
| No form backend | Enquiries depend on the guest's email or WhatsApp app | Forms state this clearly. Add server endpoint or form service later (needs approval) |
| Third-party cookie/consent rules (Cloudbeds, Secure Bookings) | Possible compliance work | Engines open on their own domains; no tracking embedded |
| Google Fonts | External request | Can self-host later in `assets/fonts/` |
| Old-site content changes after this audit | Copy drift | Re-check before launch |
