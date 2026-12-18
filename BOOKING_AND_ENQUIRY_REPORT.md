# Booking and Enquiry Report

**Date:** 18 December 2026. No reservations, payments or inventory changes were made.

## 1. Booking engines (four independent accounts)

All booking buttons read their URL from `assets/js/config.js`, so each property has one source of truth. Each engine was opened by clicking the header **Book** button on the property page, as a guest would. Opened tabs were then inspected read-only.

| Property | Provider | Account in config | Opened page (title) | Property correctly identified |
|---|---|---|---|---|
| Lodge | Cloudbeds | `us2.cloudbeds.com/reservation/5bEF9n` | "Search availability – Eagle View Lodge" (redirects to `/en/reservation/5bEF9n?currency=usd`) | ✅ "Welcome to Eagle View Lodge", date, guest and promo code search |
| Farm | Secure Bookings | `roomrate?id=048fb51f-…0fee` | "Eagle View Farm & Lake Retreat, Rwanda - Book Online" | ✅ |
| Golf | Secure Bookings | `roomrate?id=8014d34f-…bce7` | "Eagle View Golf, Rwanda - Book Online" | ✅ |
| Kimi | Secure Bookings | `roomrate?id=7650189a-…65a0` | "Eagle View Kimi Appart Hotel, Rwanda - Book Online" | ✅ |

**Observations:**
- **Cloudbeds blocks automated browsers.** Headless Chrome is redirected to a Cloudbeds `/404?…error_code=GENERIC` page. With a normal browser identity the engine loads correctly, so real guests are unaffected. Automated link monitoring of the Lodge engine will report false failures.
- **Cloudbeds lists a different property email,** `eagleviewkigali@gmail.com`, while the Lodge website uses `booking@eagleviewrwanda.com`. Cloudbeds also lists check-in 14:00 and check-out 12:00, matching the site. Which email should guests use? This needs business confirmation; nothing was changed.
- **Secure Bookings (Hotel Link Solutions)** shows prices in USD for all three properties.
- **The reservation dialog** (homepage header, menu, homepage mobile bar, closing section) lists the four engines separately and says so plainly. There is no combined engine.

## 2. Enquiry forms

**How they work.** There is no backend: a valid form composes either a `mailto:` link to the property's email, or a `wa.me` link to its WhatsApp number with the message prefilled. The guest's own app opens and the guest presses send. The page then confirms: *"…Please press send there. Your request is confirmed only when the team replies."* Nothing is stored or submitted by the site.

| Form | Fields (required in bold) | Email | WhatsApp | Status |
|---|---|---|---|---|
| Lodge, table request | **Name, Phone, Date, Time** (12:00 to 21:30), **Guests**, Preferred space, Notes | booking@eagleviewrwanda.com | 250783073921 | Live |
| Lodge, room enquiry | **Name, Email, Arrival, Nights, Guests**, Room, Message | same | same | Live |
| Farm, stay enquiry | **Name, Email, Arrival, Nights, Guests**, Interested in, Message | info@eagleviewfarm.rw | 250792869782 | Live |
| Golf, stay enquiry | **Name, Email, Arrival, Nights, Guests**, Reason for travel, Message | not confirmed | not confirmed | **Dormant** (hidden) |
| Kimi, stay enquiry | **Name, Email, Arrival, Nights, Guests**, Stay type, Message | not confirmed | not confirmed | **Dormant** (hidden) |

**Verified behaviour (automated):**
- Required fields block empty submission.
- Arrival dates before today are refused.
- The phone field rejects letters.
- Email fields use native validation.
- The email subject reads, for example, "Room enquiry: Eagle View Lodge".
- The body lists only the fields the guest filled in, with readable labels.
- WhatsApp opens in a new tab; email opens in the same tab.

**Mobile:** forms stack to one column at ≤520 px, and each field is at least 48 px tall.

## 3. Enabling Golf and Kimi enquiries (no code changes needed)
1. Confirm the reservation email and/or a WhatsApp number with each property.
2. In `assets/js/config.js`, fill in `email` and/or `whatsapp` (international format without `+`, e.g. `250796836423`) for `golf` or `kimi`.
3. Done. The form appears and shows only the confirmed channels. This was tested by injecting a sample email in the test browser: the Golf form appeared with only the email button, and composed `mailto:` to that address.

## 4. What was deliberately not built
- **No PHP backend, form service or SMTP.** There are no credentials, and no approval. The current approach is honest and has no running cost. If server-side forms are wanted later, see PROJECT_ARCHITECTURE.md (only the submit handler changes).
- **No combined or universal booking engine,** and no prices or availability shown on the site.
