# clinic-sites-workflow

Internal workflow repository. Private.

## What this is

Single source of truth for building bilingual French/Arabic websites for private medical clinics in Algeria. Not a framework, not a build target — files here get copied and hand-edited per client. Stack is plain HTML + CSS + vanilla JavaScript. Deployment is Hostinger file-manager upload.

## Stack

- HTML + CSS + vanilla JavaScript (no React, no build tools, no npm).
- EmailJS for form-to-email delivery.
- Callmebot for form-to-WhatsApp notifications on the doctor's phone.
- Hostinger shared Business plan for hosting and .com domains.
- Reference baseline: the Siari site (`base-template/`).

## Folder map

```
docs/                workflow documentation (read before starting a new client)
base-template/       sanitized reference clone of the Siari site
components/          drop-in HTML fragments: heroes, services, team, testimonials, faq, footers
palettes/            five CSS files defining color variables per specialty
specialty-starters/  pick-lists of which components + palette to use per specialty
clients/             one folder per client (contains config.local.js — git-ignored)
scripts/             shell scripts (new-client.sh)
```

## How to scaffold a new client

```bash
./scripts/new-client.sh <slug> <palette> <specialty>

# Example:
./scripts/new-client.sh siari-ramzi teal-navy generaliste
```

The script validates inputs, copies `clients/_template/` into `clients/<slug>/`, wires the palette, generates a stub `config.local.js`, and prints the specialty starter's component pick-list.

## Secrecy rules

Two hard rules:

1. **API keys never get committed.** EmailJS keys, Callmebot keys, reCAPTCHA keys — all live in `config.local.js`, which is in `.gitignore`.
2. **Client configs never get committed.** Clinic phone numbers, doctor names, WhatsApp numbers, Callmebot keys — all in `config.local.js`.

No public forks. No GitHub Pages on this repo. No GitHub Actions that echo URLs or keys. No README or blog posts documenting the workflow publicly.

## Where things live

- **Ops, CRM, pipeline, prospects** — Notion (see `notion-setup-plan.md` in the parent folder).
- **Financial ledger** — Excel (`ralong-ledger-YYYY.xlsx`).
- **Technical artifacts** — this repo.
- **Private business docs** — `clients/<slug>/secrets/` (git-ignored).

## Onboarding order (for future-you after a break)

1. Read `docs/workflow.md` — the 7-step production process.
2. Read `docs/client-onboarding.md` — what to collect from a new client.
3. Read `docs/emailjs-setup.md` and `docs/callmebot-setup.md` — per-clinic service setup.
4. Run `./scripts/new-client.sh <slug> <palette> <specialty>` with dummy args first to watch it work.
5. Open the generated `clients/<slug>/` folder, fill `config.local.js`, customize `index.html`, deploy via Hostinger file manager.

## Languages in this repo

Working language in docs is English. French and Arabic text appears only in client-facing material (scripts, contract snippets, UI strings). French terms are glossed on first use; Arabic is kept verbatim because it will ship to clients.
