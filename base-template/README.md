# Base template

This is the canonical clinic-site skeleton. Every client site is a customization of these files.

## What's in here

```
base-template/
  index.html                      structural skeleton with all sections wired
  assets/
    css/styles.css                palette-driven stylesheet (imports a palette CSS)
    js/main.js                    form handling + language toggle + UI bindings
    images/.gitkeep               placeholder (client puts real images in per-client folder)
  config.local.example.js         documents the required config shape (committed)
```

## Iron rules

1. **Never commit a `config.local.js` with real keys.** Only `config.local.example.js` goes in git.
2. **No hardcoded client values in this folder.** Any clinic name, phone, email, key belongs in `config.local.js`.
3. **No color literals in component CSS.** Only `var(--color-*)` references — palette files hold the hex.
4. **Relative asset paths only** (`./assets/...`), never absolute.

## Sections in `index.html`

Top to bottom:

1. `<head>` — meta, Open Graph, schema.org JSON-LD stub.
2. Language toggle + nav.
3. Hero (with appointment CTA).
4. Services grid.
5. About + doctor bio.
6. Why choose us / differentiators.
7. Testimonials slider.
8. Photo gallery.
9. Appointment form (the conversion goal).
10. FAQ accordion.
11. Tarifs / CNAS note.
12. Horaires (opening hours, live status via `main.js` clock).
13. Contact block + Google Maps embed.
14. Footer.

## Customizing for a new clinic

Do not edit this folder per-client. Instead:

```bash
./scripts/new-client.sh <slug> <palette> <specialty>
```

This copies `base-template/*` + a specialty starter into `clients/<slug>/`, wires the palette import, and stubs `config.local.js`. Edit everything inside `clients/<slug>/` only.

## Language switch

The site uses a `data-fr` / `data-ar` attribute pattern. Any element with both attributes will swap text based on the current language. Language is persisted in `localStorage` under `hc_lang`.

```html
<h1 data-fr="Votre santé, notre priorité" data-ar="صحتك، أولويتنا">Votre santé, notre priorité</h1>
```

(Translation: "Your health, our priority.")

RTL switching toggles `<html dir="rtl">` when Arabic is active.

## Form submission flow

`main.js` handles three things on submit:
1. Honeypot check (`fwebsite` hidden field must be empty).
2. Submit-time guard (page-open to submit ≥ `MIN_FORM_FILL_MS`, default 3,500ms).
3. EmailJS send → Callmebot fetch → optional Apps Script webhook, all in parallel after primary email success.

See `docs/emailjs-setup.md` and `docs/callmebot-setup.md` for the secrets side.
