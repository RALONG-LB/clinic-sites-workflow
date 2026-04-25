# Client onboarding

## Client-facing WhatsApp message (send within 30 min of signing)

> **Bienvenue chez Ralong.**
>
> Pour livrer votre site sous 10 jours, j'ai besoin de ces 7 éléments:
>
> 1. Logo (même basse qualité, je retravaille).
> 2. Liste des services + 1 phrase de description pour chacun.
> 3. Bio + photo du/des médecin(s).
> 4. Adresse exacte + lien Google Maps.
> 5. Téléphone, WhatsApp, email, réseaux sociaux.
> 6. Horaires par jour (et horaires Ramadan si différents).
> 7. 5 photos du cabinet (smartphone suffit — façade, accueil, salle de soins, équipe, équipement).
>
> Vous pouvez tout m'envoyer sur WhatsApp: +213 794 02 74 71
> *Délai idéal: 48h après signature.*

*(Welcome to Ralong. To deliver your site within 10 days, I need these 7 items: logo, services list, doctor bio + photo, exact address, contact details, hours per day, 5 cabinet photos. Send everything via WhatsApp.)*

## Internal checklist — from signing to launch

This is the per-client version. The Notion Pipeline CRM row is the source of truth; this file is the convenient in-repo copy.

### Immediately after signing

- [ ] 50% deposit received (BaridiMob / CCP / bank transfer / cash).
- [ ] Facture for 50% issued with mandatory mention "TVA non applicable — Article 282 sexies du CIDTA".
- [ ] Onboarding WhatsApp message sent.
- [ ] Notion Pipeline CRM row created. `Pipeline status = Signed`.
- [ ] `./scripts/new-client.sh <slug> <palette> <specialty>` run, `clients/<slug>/` folder ready.

### Content intake (target 48h after signing)

- [ ] Logo received.
- [ ] Services list received.
- [ ] Doctor bio + photo received.
- [ ] Address + Google Maps URL received.
- [ ] Phone, WhatsApp, email, socials received.
- [ ] Hours per day received (with day-of-week breakdown).
- [ ] 5 cabinet photos received.

### Technical setup

- [ ] EmailJS service `service_<slug>` created, template `template_<slug>` created, Allowed Domains set.
- [ ] reCAPTCHA v2 site key created (from client #3 onwards), pasted into `config.local.js`.
- [ ] Callmebot activation message sent to doctor.
- [ ] Callmebot key received from doctor, logged in Notion + pasted into `config.local.js`.
- [ ] Hostinger subdomain live for preview.
- [ ] Custom domain registered/pointed to Hostinger, auto-renew set to OFF.
- [ ] SSL green on custom domain.
- [ ] Favicon (512×512 PNG) generated from logo and uploaded.
- [ ] Open Graph tags filled: `og:title`, `og:description`, `og:image`.
- [ ] `sitemap.xml` + `robots.txt` uploaded.

### SEO (Tier 2+ or as upsell)

- [ ] Google Business Profile claimed/created.
- [ ] Primary category + 2–3 secondary categories set.
- [ ] NAP matches site exactly.
- [ ] 10+ photos uploaded to GBP.
- [ ] Zone desservie set (surrounding communes listed).
- [ ] Call / Directions / Website buttons enabled.
- [ ] 1 GBP post published at launch.

### Launch day

- [ ] Test form submission end-to-end: form submits → email arrives → doctor's WhatsApp buzzes via Callmebot.
- [ ] Custom domain final swap done.
- [ ] Launch WhatsApp message sent to doctor with URLs + 1-page PDF guide.
- [ ] Second 50% invoiced.
- [ ] Second 50% received.
- [ ] Notion: `Pipeline status = Delivered`, `Delivery date` filled, `Site URL`, `Template used`, `Palette used`, `EmailJS service ID`, `Callmebot key`, `Hostinger account`, `Renewal date` (auto-computed from `Signed date`).

### 7 days after launch

- [ ] Follow-up WhatsApp with first-week stats (form submissions received, GBP views if applicable).
- [ ] Ask for Google review.
- [ ] First monthly client dashboard (if on retainer).

### 45 days before renewal

- [ ] Renewal conversation sent (see Notion `Templates & Resources → Renewal conversation`).
- [ ] Follow up at day -30, -15, -5 if no response.

---

## Per-client folder contents after onboarding

Each `clients/<slug>/` folder should contain:

```
clients/<slug>/
├── index.html                      (customized from base-template)
├── assets/css/styles.css           (imports palette + overrides as needed)
├── assets/js/main.js               (reads from config.local.js)
├── assets/images/                  (logo, hero photos, team, gallery)
├── config.local.js                 (git-ignored — EmailJS keys, Callmebot, clinic constants)
├── config.local.example.js         (committed — documents required shape, no real values)
├── README.md                       (per-client notes, EmailJS IDs, renewal date, link to Notion row)
└── secrets/                        (git-ignored — signed contract PDF, invoice PDFs)
```
