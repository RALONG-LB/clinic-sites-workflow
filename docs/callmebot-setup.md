# Callmebot setup

Callmebot is the WhatsApp-notification layer that turns every form submission into an instant buzz on the doctor's phone. Free, fast, and the single highest-impact demo feature.

## 3-step doctor activation

Per-doctor. Cannot be shared — each doctor has his own personal Callmebot API key tied to his own WhatsApp number.

1. **The doctor** sends this exact message — copy-paste — from *his own WhatsApp* to `+34 644 51 95 23`:
   ```
   I allow callmebot to send me messages
   ```
   (The message must be in English and exact. Not `"je permets..."`, not a translation.)

2. **Callmebot replies** within a few minutes (occasionally up to 48 hours in some regions) with a personal API key that looks like a long alphanumeric string.

3. **The doctor sends you the key** via WhatsApp. You paste it into `clients/<slug>/config.local.js` under `callmebot.apiKey`, and log it in the Notion Pipeline CRM row under `Callmebot key`.

That's it. The site is now wired.

## Phone number format

Callmebot wants the doctor's WhatsApp number in full international format without `+` or spaces. Algerian mobile example: `213794027471` (not `+213 794 02 74 71`, not `0794027471`).

Put the formatted number in `config.local.js` under `callmebot.phone`.

## The snippet — what the site does

From `main.js`, inside the `emailjs.send().then(...)` block, right after the email succeeds:

```javascript
const callmebotText = `Nouveau RDV: ${prenom} ${nom} - ${tel} - ${svc} le ${dateStr}`;
fetch(
  `https://api.callmebot.com/whatsapp.php?phone=${config.callmebot.phone}` +
  `&text=${encodeURIComponent(callmebotText)}` +
  `&apikey=${config.callmebot.apiKey}`
).catch(() => { /* non-blocking — email already went through */ });
```

Fire-and-forget. If Callmebot is slow or down, the email path has already succeeded, so the doctor still gets the notification — just via email rather than WhatsApp.

## Why we use GET, not POST

Callmebot's public API is a GET endpoint by design. All parameters (`phone`, `text`, `apikey`) are URL query strings. This looks weird — the API key is in the URL — but it's how the service works. Mitigations:

- The Allowed Domains whitelist on EmailJS prevents the key from being abused from arbitrary sites.
- Rate-limit per-key means even a leaked key is low-value to attackers.
- The key belongs to the *doctor's* WhatsApp, not yours — so the worst case is the doctor getting spam messages. Still: don't commit keys.

## Redundancy — the 3-layer pattern

Per playbook §5.7, every client site should submit through three layers:

1. **Primary** — EmailJS to the doctor's email. Persistent, searchable, permanent record.
2. **Secondary** — Callmebot to the doctor's WhatsApp. 2–3s notification, attention-grabbing, impossible to miss.
3. **Tertiary (Tier 2+)** — Google Apps Script webhook to a per-clinic Google Sheet. Searchable permanent log, survives inbox fails.

`main.js` fires all three in parallel after form validation. If any of them fail, the form still reports success if EmailJS succeeded (the email is the system of record; WhatsApp and Sheet are bonuses).

## Failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Doctor says "I never got a WhatsApp but the email came through" | Callmebot key not activated yet, or deactivated after 30 days of no use | Doctor re-sends the activation message. Key regenerates. |
| Doctor's WhatsApp buzzes twice for every submission | Two services (yours + old) firing the same fetch | Check `main.js` for duplicate `fetch` calls. |
| Network tab shows `404` on `whatsapp.php` | Phone number in wrong format (has `+` or spaces) | Strip non-digits in `config.local.js`. |
| Network tab shows `apikey invalid` | Wrong API key or belongs to a different number | Doctor confirms the key was for the phone number you're calling. |
| Messages stopped working after the doctor changed phones | Callmebot is tied to the WhatsApp account, which is tied to the number — changing number breaks it | Doctor re-activates on the new number, sends you the new key, you update `config.local.js`. |

## Privacy note

Every Callmebot key is personal. Do not reuse one doctor's key for another doctor. If you do, the second doctor's patient notifications will arrive on the first doctor's phone — which is a privacy breach under basic confidentiality obligations.

Log the key in Notion CRM (for your recovery), but never in the repo, never in a public channel, never in an email.
