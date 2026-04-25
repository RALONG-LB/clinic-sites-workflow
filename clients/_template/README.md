# clients/_template

This is the reference layout of a per-client folder. Never used directly — `./scripts/new-client.sh <slug> <palette> <specialty>` copies this structure into `clients/<slug>/` and wires the palette.

## Expected contents after creation

```
clients/<slug>/
├── index.html                    customized from base-template
├── assets/
│   ├── css/styles.css            imports palettes/<palette>.css
│   ├── js/main.js                usually unchanged from base-template
│   └── images/                   logo, hero, doctor, gallery, og-image
├── config.local.js               git-ignored — real EmailJS + Callmebot keys
├── config.local.example.js       committed — template shape
├── README.md                     per-client notes (EmailJS IDs, renewal date, Notion row link)
└── secrets/                      git-ignored — contract PDFs, invoices, prescription
```

## Per-client README template

Copy this into `clients/<slug>/README.md` after creation:

```markdown
# <Clinic name>

- **Slug:** <slug>
- **Specialty:** <specialty>
- **City:** <city>
- **Domain:** https://<clinic-domain>
- **Launch date:** <YYYY-MM-DD>
- **Renewal date:** <YYYY-MM-DD> (signed + 365 days)
- **Palette:** <palette name>
- **Notion row:** <URL to Notion Pipeline CRM row>
- **Hostinger plan:** Premium | Business | Cloud Startup

## Contacts

- Doctor: Dr. <Name> — <phone> — <email>
- Emergency contact (spouse/staff): <name> — <phone>

## EmailJS

- Service ID: `service_<slug>`
- Template ID: `template_<slug>`
- Public key: `<key>` (also in `config.local.js`)
- Allowed domains whitelisted: <domain>, www.<domain>

## Callmebot

- Doctor's WhatsApp: `+213...`
- Key: in `config.local.js` only — NEVER in this README.

## Notes

- <anything unusual about this client: bilingual preference, special hours, etc.>
```

## `config.local.js` rule

`config.local.js` is *never* committed. The pattern:

1. `config.local.example.js` ships in git — documents the shape, has no real values.
2. On new-client creation, `new-client.sh` copies the example to `config.local.js`.
3. You fill in real values from the onboarding intake.
4. You upload `config.local.js` to Hostinger alongside the site (file manager) — Hostinger deploy pulls from this folder.

Loss of `config.local.js` = need to re-generate from Notion CRM row. Keep the Notion row current.
