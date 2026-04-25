# Hostinger deployment

## Plan choice

| Plan | Sites | Storage | Recommended for |
|---|---|---|---|
| Premium | 25 | 25 GB SSD | Months 1–3 (clients 1–10) |
| Business | 50 | 50 GB NVMe + daily backups + CDN | Default from client 10 onward |
| Cloud Startup | 100 | 100 GB NVMe + dedicated IP | Scale tier from month 6 |

Realistic capacity: leave 10–15% headroom. Business plan = 40–45 active clinic sites; after that, add a second Business plan.

## Custom domain setup

### Case A — domain bought via Hostinger at checkout (default, 90% of clients)

Domain is already attached; Hostinger handles DNS. Just verify:

1. `hPanel → Domains → <clinic-domain>` shows "Active".
2. Nameservers are set to `ns1.dns-parking.com` / `ns2.dns-parking.com` (Hostinger's default).
3. A record points at the correct Hostinger server IP.

### Case B — domain bought elsewhere

Client points the nameservers at Hostinger:

1. Log into the external registrar.
2. Change nameservers to `ns1.dns-parking.com` and `ns2.dns-parking.com`.
3. Propagation: 1–24h (usually under 4h).

### Case C — Cloudflare proxy fallback (use if SSL or performance misbehaves)

1. Create a free Cloudflare account.
2. Add the clinic's domain; copy Cloudflare nameservers.
3. Change registrar nameservers to Cloudflare's.
4. Add a CNAME or A record pointing at the Hostinger IP.
5. Enable "Proxy" (orange cloud) for SSL termination at Cloudflare's edge.
6. In Cloudflare SSL settings: "Full" mode.

## SSL

Free Let's Encrypt, auto-issued on Hostinger. Verification:

1. `hPanel → Security → SSL` → status "Active".
2. Visit `https://<clinic-domain>` — padlock visible.

**If SSL gets stuck > 24h:** retry twice, then flip to Cloudflare proxy (Case C above). Cloudflare SSL provisions in minutes.

## Caching — HTTP headers for static HTML/CSS/JS sites

In `hPanel → Advanced → Cache Manager`:

1. Enable **Object Cache** (LiteSpeed's backend cache).
2. **Static file expiration** — set 30 days for CSS, JS, images; 1 hour for HTML.

If Hostinger's UI doesn't expose these directly, add to `.htaccess` in the site root:

```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 1 hour"
  ExpiresByType text/css "access plus 30 days"
  ExpiresByType application/javascript "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/jpeg "access plus 30 days"
  ExpiresByType image/webp "access plus 30 days"
  ExpiresByType image/svg+xml "access plus 30 days"
</IfModule>
```

## Auto-renew — OFF, always

**Hard rule.** For every client domain and every Hostinger plan:

`hPanel → Billing → Subscriptions → <item> → Auto-renewal: OFF`

Why: you don't want Hostinger auto-charging your card for a domain a client hasn't paid for yet. Renewals must be manual, tied to client payment confirmation via BaridiMob or CCP.

Renewal cadence (playbook §11.5): WhatsApp reminder at day -45, -30, -15, -5 before the domain's expiry. If payment doesn't arrive by day 0, site goes dark. Playbook says 90% of late payers pay within 48h of going dark.

## Backups

- Business plan includes daily automatic backups — `hPanel → Files → Backups`.
- Once a month: manual export of every client folder to your own local drive. Zero trust in a single backup layer.
- Before a major site update (redesign, content overhaul), take a manual snapshot from `hPanel → Files → Backups → Generate new backup`.

## Multi-site on one plan

Hostinger Business allows 50 sites. Each client is a separate site, not a subfolder:

`hPanel → Websites → + Add Website → Enter domain`

Each gets its own file tree, its own SSL, its own email inboxes (up to 100 per plan), its own backups. Do not put two clinics in subfolders of one site — they'd share SSL certs, crawl inefficiencies, and backup/restore scope.

## Email inboxes

Free Hostinger email, 100 mailboxes per Business plan. Typical clinic setup:

- `contact@<clinic-domain>` — general inbox, also used as `to_email` in EmailJS.
- `rdv@<clinic-domain>` — appointment requests.
- `dr.<lastname>@<clinic-domain>` — the doctor's direct address.

Avoid Google Workspace in year 1 (~1,000 DZD/month/user is a hard sell at Tier 1 pricing).

## File-manager upload workflow

1. `hPanel → Files → File Manager → public_html/`
2. Delete the default placeholder `index.html`.
3. Upload the client folder contents (index.html, assets/, etc.) from `clients/<slug>/`.
4. Make sure `config.local.js` is included — it's git-ignored but must ship to production. (This is why the per-client folder has both `config.local.js` and `config.local.example.js` — the first is the real thing, the second is the template that stays in git.)
5. Visit `https://<clinic-domain>` to confirm.

## Things that break in production but not on localhost

- **CORS on EmailJS** — works only if the production domain matches the Allowed Domains whitelist. Add the domain before first submission test.
- **Google Maps embed** — iframes to Maps work on localhost with a permissive policy; production should use the proper embed URL with the API key (or the no-key anonymous embed for simple pin displays).
- **Mixed content** — if the site is HTTPS but you're loading an asset over HTTP, the browser blocks it silently. Check the DevTools console on first production deploy.
- **Relative paths** — `./assets/...` works everywhere; `/assets/...` works only from the site root. Prefer relative.
