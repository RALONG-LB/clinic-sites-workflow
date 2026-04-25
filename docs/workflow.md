# Production workflow — 7 steps, 6–8 hours target

Derived from playbook §5.8. Each step has a time budget and a done-when checklist. If a step overruns, note why in the client folder's `README.md` — patterns in overruns are where bottlenecks hide.

## Step 1 — Briefing (30 minutes, WhatsApp call)

Collect everything from the client that the site needs. Do not proceed without the 7 onboarding items.

**Capture:**
- Logo file (even low-res; can be redrawn).
- Full list of services with a one-line description of each.
- Doctor(s) bio + portrait photo.
- Hours per day, including Ramadan hours if different.
- Address + Google Maps pin URL.
- Phone, WhatsApp, email, Facebook/Instagram handles.
- 5 photos of the cabinet (façade, reception, treatment room, team, equipment).
- Languages required (FR only, AR only, or bilingual — default bilingual).

**Done when:** all 7 items received on WhatsApp, photos usable quality, deposit 50% confirmed.

## Step 2 — Content generation with Claude (30 minutes)

Use the master prompt in `docs/claude-prompts.md` to produce slogan, Accueil page (~200 words), À propos (~150 words), services list with descriptions, FAQ (8 Q&A), meta description, and schedule JSON — in French and Arabic.

**Done when:** all content blocks exist in French and Arabic, schedule JSON validates against the shape expected by `main.js`.

## Step 3 — Template assembly (1–2 hours)

1. Pick the specialty starter (`specialty-starters/<specialty>/README.md`) — it tells you which components + palette.
2. Run `./scripts/new-client.sh <slug> <palette> <specialty>` to scaffold `clients/<slug>/`.
3. Open `clients/<slug>/index.html` and swap the default hero, services, team, testimonials, FAQ, footer with the variants listed in the starter.
4. Apply the palette — the script already wired the `@import` in `styles.css`, but confirm no hardcoded hex values leaked in.

**Done when:** the scaffolded folder contains the right components, previews cleanly in a browser on localhost, palette variables are the only color source.

## Step 4 — Content integration (2 hours)

1. Paste the Claude-generated copy into each section.
2. Swap images — use Unsplash (royalty-free) until the client's real photos arrive, then replace.
3. Update the clock schedule per day in `config.local.js` with the `schedule` array. Do not just set opening and closing hours — encode every day of the week including days the clinic is closed.
4. Update clinic-specific constants: name, address, Google Maps embed URL, WhatsApp link, phone number.

**Done when:** no placeholder text remains, every image has alt text in French and Arabic, the clock reads the correct schedule.

## Step 5 — Technical setup (1 hour)

1. Create the Hostinger subdomain (e.g., `siari.ralong-sites.com`) for review, then the custom domain once the client approves.
2. Upload files via Hostinger file manager.
3. Verify SSL is green. If not, wait 15 min and retry; if still not, see `docs/hostinger-deploy.md` fallback.
4. Create the EmailJS service `service_<slug>` and template `template_<slug>` — see `docs/emailjs-setup.md`. Set Allowed Domains to the custom domain.
5. Configure Callmebot — send the activation message to the doctor, wait for the key, paste it into `config.local.js` — see `docs/callmebot-setup.md`.
6. Connect Google Search Console + Google Analytics (optional but recommended for Tier 2+).
7. Add favicon (512×512 PNG from the clinic logo) and OpenGraph tags (`og:title`, `og:description`, `og:image`).
8. Generate and upload `sitemap.xml` and `robots.txt`.

**Done when:** form submission test passes (email arrives + WhatsApp buzzes), SSL green, favicon visible in browser tab, site shows a thumbnail when shared on WhatsApp.

## Step 6 — Local SEO / Google Business Profile (1 hour)

Only for Tier 2+ clients (or as a paid upsell for Tier 1).

1. Claim or create the Google Business Profile at `business.google.com`.
2. Set primary category exactly (Dentiste, Laboratoire d'analyses médicales, Cabinet médical, etc.).
3. Description 750 characters with local keywords (both FR and AR).
4. NAP (Name, Address, Phone) strictly identical to the site.
5. Upload 10+ photos: façade, reception, treatment room, team, equipment.
6. Set hours including special hours (Ramadan, Aïd).
7. Zone desservie: surrounding communes.
8. Enable Call, Directions, Website buttons.

**Done when:** GBP is verified (postcard can take 5–14 days — factor this in at step 1), the Google 3-Pack search for `<specialty> <city>` shows the clinic in the first 10 results.

## Step 7 — Handover (30 minutes, WhatsApp)

1. Send the launch WhatsApp message with site URL + GBP URL.
2. Attach a 1-page PDF in French and Arabic covering: how to request changes, what's included in the forfait, when to expect annual renewal invoice.
3. Invoice the second 50%.
4. Update the Notion Pipeline CRM row: `Pipeline status = Delivered`, fill `Delivery date`, `Site URL`, `Template used`, `Palette used`, `EmailJS service ID`, `Callmebot key`, `Hostinger account`.
5. Ask for a Google review (send the pre-filled review URL via WhatsApp to the doctor).

**Done when:** second 50% received, site live on custom domain, Notion row updated, review request sent.

---

## Common time overruns and how to cut them

| Overrun | Symptom | Mitigation |
|---|---|---|
| Client not sending photos | Step 4 stalls indefinitely | At signing, say "J'ai besoin des 7 éléments sous 7 jours, sinon le projet est suspendu." Use a placeholder set from Unsplash so the visual layout is approved in parallel. |
| Scope creep mid-build | Step 4 doubles in time | Contract clause 7: new pages/sections/features are separate quotes. Batch small requests for next update cycle. |
| Callmebot key delay | Step 5 gets blocked at form test | Doctor's Callmebot activation can take up to 48h. Send him the activation instructions on the day of signing, not on build day. |
| Hostinger SSL stuck > 24h | Step 5 green-check never lands | Put the site on Cloudflare proxy as fallback; SSL provisions in minutes via Cloudflare's free tier. |
| GBP verification postcard delay | Step 6 can't complete | Start GBP verification on day 1 of the project; it runs in parallel with the rest. |
| Doctor wants last-minute changes before launch | Step 7 slips | Ship to the Hostinger subdomain for review first, not straight to custom domain. Lock the custom domain swap to a scheduled 30-min window where you'll be responsive.|
