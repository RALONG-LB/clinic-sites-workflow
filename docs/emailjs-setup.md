# EmailJS setup

EmailJS handles the form-to-email delivery from every client site. Setup is per-clinic and strictly isolated.

## The iron rule: one service + one template per clinic

Never share EmailJS services or templates between clinics. Each clinic gets:

- One EmailJS **service** — `service_<slug>` (e.g., `service_siari_ramzi`).
- One EmailJS **template** — `template_<slug>` (e.g., `template_siari_ramzi`).

Why: if one clinic's site is spammed or its quota is burned, another clinic's form keeps working. Shared services = blast-radius problems.

Historical note: the original Siari setup uses `service_reservation` and `template_aevjymq`. When onboarding new clients, create new per-clinic services; do not reuse the Siari ones.

## Allowed Domains whitelist

On the EmailJS dashboard, for each service:

1. Open the service settings.
2. Find "Allowed Domains" (or "Allowed origins").
3. Add the clinic's custom domain — e.g., `cabinet-siari.com`, `www.cabinet-siari.com`, plus the Hostinger preview subdomain if still in use.
4. Save.

Without this whitelist, anyone who views your EmailJS public key in browser source can reuse it from their own site and burn through your monthly quota. The public key is *supposed* to be visible (that's how EmailJS works) — Allowed Domains is the real enforcement.

## Quota tiers and upgrade triggers

| Tier | Emails/month | Monthly price | Upgrade trigger |
|---|---|---|---|
| Free | 200 | $0 | Clients 1–3 only |
| Personal | 1,000 | $7 (~950 DZD) | At client 4. Don't wait for overflow. |
| Professional | 10,000 | $25 (~3,400 DZD) | At client 25. |

A typical clinic site receives 30–60 submissions/month. Do the math: 5 clients × 40/month = 200, already at the free-tier ceiling.

## reCAPTCHA v2

Currently disabled on Siari (`RECAPTCHA_SITE_KEY=''` in `main.js`). Enable at client 3 or at the first spam incident, whichever comes first.

To enable:

1. Create a reCAPTCHA v2 site at `https://www.google.com/recaptcha/admin`.
2. Add the custom domain.
3. Copy the site key into `config.local.js` under `recaptcha.siteKey`.
4. `main.js` detects a non-empty site key and renders the widget automatically.

## EmailJS template — canonical variable list

Keep this list stable across all clinics. The site's `main.js` always sends these fields; the template HTML can use any subset.

| Variable | Source | Example |
|---|---|---|
| `to_email` | `config.local.js` → `clinic.email` | `contact@cabinet-siari.com` |
| `reply_to` | Phone field (so replies land on the patient's phone number as the reply-to address) | `+213 5XX XX XX XX` |
| `subject` | Auto: `[RDV] <prenom> <nom> - <service> - <date>` | `[RDV] Karim Benali - Consultation - 14/05/2026` |
| `patient_name` | `prenom + nom` | `Karim Benali` |
| `patient_tel` | Phone field | `+213 5XX XX XX XX` |
| `service` | Service select | `Consultation générale` |
| `date_rdv` | Date field formatted | `14/05/2026` |
| `heure_rdv` | Time slot select | `10h00` |
| `email_html` | Pre-rendered HTML body (styled card) | `<!DOCTYPE html>...` |
| `csv_line` | One-line CSV for Easy Clinic paste | `Benali;Karim;+213...;...` |
| `csv_header` | Header row matching `csv_line` | `Nom;Prenom;Telephone;...` |
| `message` | Free-text message field | `Douleur dentaire depuis 3 jours` |

## Honeypot and submit-time guards

Every site includes two anti-bot layers in `main.js`:

1. **Honeypot field** — a hidden input named `fwebsite`. Bots fill it automatically; real humans leave it blank. If non-empty, submission is silently blocked (returns `{ok:false, spam:true}` without a user-visible error).
2. **Minimum fill time** — the site records page-open time in a hidden `fform-start` field. If the form is submitted in less than `MIN_FORM_FILL_MS` (currently 3,500 ms), it's rejected with a soft error.

Tune `MIN_FORM_FILL_MS` in `config.local.js` if a client reports legitimate submissions being blocked (very rare — real users take 15s+ to fill the form).

## Debugging: submissions stopped arriving

Work through this list in order:

1. **Quota** — EmailJS dashboard → usage graph. If hit ceiling, upgrade immediately; existing submissions beyond quota are dropped, not queued.
2. **Allowed Domains** — did the clinic change domains or switch from subdomain to custom domain without updating the whitelist?
3. **Honeypot** — is the `fwebsite` field visible in the rendered HTML? (Some CSS regressions can reveal it and cause real users to fill it.)
4. **Submit-time** — if `MIN_FORM_FILL_MS` is unusually high, or the page load is unusually fast, real submissions can be misclassified.
5. **reCAPTCHA** — if enabled but the site key is wrong or the domain not registered, all submissions fail silently.
6. **Doctor's inbox** — emails may be landing in the spam folder. Ask him to check; add your sending domain to his safe senders.
7. **Callmebot separately** — if the email arrives but WhatsApp doesn't, the issue is Callmebot, not EmailJS. See `docs/callmebot-setup.md`.
