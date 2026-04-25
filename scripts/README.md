# Scripts

## `new-client.sh`

Scaffold a new client folder. See the script's header comment for usage.

```bash
./scripts/new-client.sh siari-ramzi mint-white dentiste
```

Make it executable once:

```bash
chmod +x ./scripts/new-client.sh
```

### On Windows

If running under Git Bash or WSL, the script works as-is. Under PowerShell, either:

- Run it through Git Bash, or
- Adapt to a PowerShell equivalent — planned future addition as `new-client.ps1`.

## Future scripts (planned)

- `deploy-check.sh` — runs pre-deploy sanity checks: verify `config.local.js` is filled, no placeholder `XXX` remains in `index.html`, all images referenced exist.
- `backup-client.sh <slug>` — zips `clients/<slug>/` excluding `secrets/` and `config.local.js` for client handoff.
- `renewal-report.sh` — scans all `clients/*/README.md` and outputs a table of upcoming renewal dates sorted by proximity.
