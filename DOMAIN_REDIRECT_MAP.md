# Domain Redirect Map

**Status:** prepared, **not applied**. No DNS, hosting or live redirects were changed.

- **NEW** below means the final Collection domain, currently the placeholder `https://www.eagleviewcollection.example`. Replace it when decided; `tools/set-domain.js` handles the new site itself, and this file is updated by hand.
- **Sources:**
  - the Lodge's WordPress sitemap (`wp-sitemap.xml`): pages, posts, categories, tags
  - the Farm app's route table, read from its JavaScript bundle
  - the Golf and Kimi Hotel Link sitemaps
  - all collected 18 Dec 2026
- **Principle:** every valuable page goes to its closest section. Only true leftovers fall back to the property page, and nothing is sent blindly to the Collection homepage.
- **All redirects are permanent (301).** Destinations with `#` land on a specific section (browsers keep the fragment).

## 1. eagleviewrwanda.com → Eagle View Lodge

| Old URL | New destination | Note |
|---|---|---|
| `/` | `NEW/lodge/` | |
| `/lodging/` | `NEW/lodge/#stay` | |
| `/lodging/penthouse/` | `NEW/lodge/#penthouse` | Room card anchor |
| `/lodging/honeymoon-suite/` | `NEW/lodge/#honeymoon-suite` | |
| `/lodging/master-bedroom/` | `NEW/lodge/#master-bedroom` | |
| `/lodging/senior-bedroom-eagle-view-lodge/` | `NEW/lodge/#senior-bedroom` | |
| `/lodging/junior-bedroom/` | `NEW/lodge/#junior-bedroom` | |
| `/lodging/mini-studio/` | `NEW/lodge/#mini-studio` | |
| `/lodging/studio-apartment-1/` | `NEW/lodge/#studio-apartment-1` | |
| `/lodging/studio-apartment-2/` | `NEW/lodge/#studio-apartment-2` | |
| `/lodging/2-bedrooms-apartment/` | `NEW/lodge/#family-rooms` | Shown as "Family Rooms" |
| `/restaurants/` | `NEW/lodge/#restaurant` | |
| `/category/restaurant/`, `/tag/eagle-view-restaurant/` | `NEW/lodge/#restaurant` | |
| `/amenities/` | `NEW/lodge/#intro` | Facilities list is in the introduction |
| `/events/`, `/blog/` | `NEW/lodge/#art` | Art & events |
| `/category/events/`, `/category/art-exhibitions/`, `/category/news/` | `NEW/lodge/#art` | |
| `/a-new-story-on-our-walls-experience-the-new-paintings-at-eagle-view-lodge/` | `NEW/lodge/#art` | NP ARTS collection |
| `/end-of-2025-year-dinner-eagle-view-lodge/`, `/new-years-eve-2025-eagleview/`, `/new-years-eve-exclusive-dinner/`, `/mothers-day-brunch-at-eagle-view-lodge/`, `/valentines2022/` | `NEW/lodge/#art` | Past events |
| `/tag/*` (new-years-eve, new-year, special-package, dinner, newyeardinner, festivespirit, brunch, mothers-day) | `NEW/lodge/#art` | |
| `/discover-our-bohemian-lodge-restaurant-two-new-rooms-await/` | `NEW/lodge/#stay` | |
| `/rejuvenate-and-restore-with-our-signature-massages/` | `NEW/lodge/` | ⚠ Massages are not on the new site. Confirm whether still offered |
| `/contact/`, `/reservations/` | `NEW/lodge/#book` | |
| `/special-promotions/`, `/category/offers/` | `NEW/lodge/#book` | No offers on the new site yet |
| `/privacy-policy/`, `/terms-conditions/` | ⚠ **Blocked:** needs new legal pages | Keep the old pages live, or point to the new legal pages once they exist |
| `/wp-content/uploads/*` | no redirect (let it 404 on the old host) | Old image files; avoids redirecting image requests to HTML pages |
| anything else | `NEW/lodge/` | Fallback |

## 2. eagleviewfarm.rw → Eagle View Farm

| Old URL | New destination | Note |
|---|---|---|
| `/` | `NEW/farm/` | |
| `/stay` | `NEW/farm/#stay` | |
| `/experiences` | `NEW/farm/#experiences` | |
| `/packages` | `NEW/farm/#packages` | |
| `/farm-life` | `NEW/farm/#story` | |
| `/inyambo` and `/Inyambo` | `NEW/farm/#culture` | The old site uses both spellings |
| `/troupe` | `NEW/farm/#troupe` | |
| `/coming-soon` | `NEW/farm/#next` | "Growing next" |
| `/gallery` | `NEW/farm/#stay` | Main gallery is in the stay section |
| `/contact` | `NEW/farm/#book` | |
| `/projects`, `/events` | `NEW/farm/` | Content not carried over; confirm |
| `/day-camp` | `NEW/farm/` | ⚠ Summer 2026 camp not on the new site; confirm status |
| anything else | `NEW/farm/` | Fallback |

## 3. eagleviewgolfkigali.com (www and bare) → Eagle View Golf

| Old URL | New destination |
|---|---|
| `/`, `/en/` | `NEW/golf/` |
| `/en/reservation` | `NEW/golf/#book` |
| `/en/photo` | `NEW/golf/#gallery` |
| `/en/location` | `NEW/golf/#location` |
| `/en/contactus` | `NEW/golf/#book` |
| `/en/sitemap`, anything else | `NEW/golf/` |

## 4. eagleviewkimi.com (www and bare) → Eagle View Kimi

| Old URL | New destination |
|---|---|
| `/`, `/en/` | `NEW/kimi/` |
| `/en/reservation` | `NEW/kimi/#book` |
| `/en/photo` | `NEW/kimi/#stay` |
| `/en/tour` | `NEW/kimi/#neighbourhood` |
| `/en/location` | `NEW/kimi/#neighbourhood` |
| `/en/contactus` | `NEW/kimi/#book` |
| `/en/sitemap`, anything else | `NEW/kimi/` |

## 5. Ready-to-use Apache rules (for each old domain's host)

**Where these go.** Each block goes in the `.htaccess` of the server answering for that old domain. **Golf and Kimi are currently hosted by Hotel Link Solutions,** so their domains must first point to a host you control (a DNS change, done by the domain owner) before these rules can run.

**Before use,** replace `https://NEW` with the final domain. `NE` keeps the `#` intact.

```apache
# eagleviewrwanda.com → Lodge
RewriteEngine On
RewriteRule ^wp-content/uploads/ - [L]
RewriteRule ^lodging/penthouse/?$ https://NEW/lodge/#penthouse [R=301,L,NE]
RewriteRule ^lodging/honeymoon-suite/?$ https://NEW/lodge/#honeymoon-suite [R=301,L,NE]
RewriteRule ^lodging/master-bedroom/?$ https://NEW/lodge/#master-bedroom [R=301,L,NE]
RewriteRule ^lodging/senior-bedroom-eagle-view-lodge/?$ https://NEW/lodge/#senior-bedroom [R=301,L,NE]
RewriteRule ^lodging/junior-bedroom/?$ https://NEW/lodge/#junior-bedroom [R=301,L,NE]
RewriteRule ^lodging/mini-studio/?$ https://NEW/lodge/#mini-studio [R=301,L,NE]
RewriteRule ^lodging/studio-apartment-1/?$ https://NEW/lodge/#studio-apartment-1 [R=301,L,NE]
RewriteRule ^lodging/studio-apartment-2/?$ https://NEW/lodge/#studio-apartment-2 [R=301,L,NE]
RewriteRule ^lodging/2-bedrooms-apartment/?$ https://NEW/lodge/#family-rooms [R=301,L,NE]
RewriteRule ^lodging/?$ https://NEW/lodge/#stay [R=301,L,NE]
RewriteRule ^discover-our-bohemian-lodge-restaurant-two-new-rooms-await/?$ https://NEW/lodge/#stay [R=301,L,NE]
RewriteRule ^(restaurants|category/restaurant|tag/eagle-view-restaurant)/?$ https://NEW/lodge/#restaurant [R=301,L,NE]
RewriteRule ^amenities/?$ https://NEW/lodge/#intro [R=301,L,NE]
RewriteRule ^(contact|reservations|special-promotions|category/offers)/?$ https://NEW/lodge/#book [R=301,L,NE]
RewriteRule ^(events|blog|category/.+|tag/.+)/?$ https://NEW/lodge/#art [R=301,L,NE]
RewriteRule ^(a-new-story-on-our-walls-experience-the-new-paintings-at-eagle-view-lodge|end-of-2025-year-dinner-eagle-view-lodge|new-years-eve-2025-eagleview|new-years-eve-exclusive-dinner|mothers-day-brunch-at-eagle-view-lodge|valentines2022)/?$ https://NEW/lodge/#art [R=301,L,NE]
# Legal pages: keep live until replacements exist (remove these two lines when the new pages are ready)
RewriteRule ^(privacy-policy|terms-conditions)/?$ - [L]
RewriteRule ^ https://NEW/lodge/ [R=301,L]
```

```apache
# eagleviewfarm.rw → Farm
RewriteEngine On
RewriteRule ^stay/?$ https://NEW/farm/#stay [R=301,L,NE]
RewriteRule ^experiences/?$ https://NEW/farm/#experiences [R=301,L,NE]
RewriteRule ^packages/?$ https://NEW/farm/#packages [R=301,L,NE]
RewriteRule ^farm-life/?$ https://NEW/farm/#story [R=301,L,NE]
RewriteRule ^inyambo/?$ https://NEW/farm/#culture [R=301,L,NE,NC]
RewriteRule ^troupe/?$ https://NEW/farm/#troupe [R=301,L,NE]
RewriteRule ^coming-soon/?$ https://NEW/farm/#next [R=301,L,NE]
RewriteRule ^gallery/?$ https://NEW/farm/#stay [R=301,L,NE]
RewriteRule ^contact/?$ https://NEW/farm/#book [R=301,L,NE]
RewriteRule ^ https://NEW/farm/ [R=301,L]
```

```apache
# eagleviewgolfkigali.com → Golf   (same pattern for eagleviewkimi.com → kimi, see table 4)
RewriteEngine On
RewriteRule ^en/reservation/?$ https://NEW/golf/#book [R=301,L,NE]
RewriteRule ^en/photo/?$ https://NEW/golf/#gallery [R=301,L,NE]
RewriteRule ^en/location/?$ https://NEW/golf/#location [R=301,L,NE]
RewriteRule ^en/contactus/?$ https://NEW/golf/#book [R=301,L,NE]
RewriteRule ^ https://NEW/golf/ [R=301,L]
```

```apache
# eagleviewkimi.com → Kimi
RewriteEngine On
RewriteRule ^en/reservation/?$ https://NEW/kimi/#book [R=301,L,NE]
RewriteRule ^en/photo/?$ https://NEW/kimi/#stay [R=301,L,NE]
RewriteRule ^en/(tour|location)/?$ https://NEW/kimi/#neighbourhood [R=301,L,NE]
RewriteRule ^en/contactus/?$ https://NEW/kimi/#book [R=301,L,NE]
RewriteRule ^ https://NEW/kimi/ [R=301,L]
```

## 6. After switching
1. Test each row of the tables with `curl -I` (expect `301` and the right `Location`).
2. In Google Search Console, add the new domain, submit `sitemap.xml`, and use the **Change of Address** tool for each old domain that had a property in Search Console.
3. Keep the old domains registered and redirecting for **at least 12 months**.
4. Update the booking engines' "website" field (Cloudbeds lists `eagleviewrwanda.com`), Google Business profiles and social bios to the new URLs.
