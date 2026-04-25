#!/usr/bin/env bash
# new-client.sh — scaffold a new client folder from base-template + specialty starter.
#
# Usage:
#   ./scripts/new-client.sh <slug> <palette> <specialty>
#
# Example:
#   ./scripts/new-client.sh siari-ramzi mint-white dentiste
#
# After running, edit:
#   - clients/<slug>/config.local.js            (fill real EmailJS, Callmebot keys)
#   - clients/<slug>/index.html                 (clinic content)
#   - clients/<slug>/README.md                  (Notion link, renewal date)
#
# Then in Notion, create the matching Pipeline CRM row with the slug.

set -euo pipefail

SLUG="${1:-}"
PALETTE="${2:-teal-navy}"
SPECIALTY="${3:-generaliste}"

if [[ -z "$SLUG" ]]; then
  echo "Usage: $0 <slug> <palette> <specialty>"
  echo "Palettes: teal-navy | rose-cream | deep-blue-silver | mint-white | purple-gold"
  echo "Specialties: generaliste | dentiste | gyneco | radiologie | laboratoire-analyses"
  exit 1
fi

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC_BASE="$REPO_ROOT/base-template"
SRC_STARTER="$REPO_ROOT/specialty-starters/$SPECIALTY"
PALETTE_FILE="$REPO_ROOT/palettes/$PALETTE.css"
DEST="$REPO_ROOT/clients/$SLUG"

# Validation
if [[ -d "$DEST" ]]; then
  echo "ERROR: $DEST already exists. Refusing to overwrite."
  exit 1
fi
if [[ ! -f "$PALETTE_FILE" ]]; then
  echo "ERROR: palette not found: $PALETTE_FILE"
  exit 1
fi
if [[ ! -d "$SRC_STARTER" ]]; then
  echo "ERROR: specialty starter not found: $SRC_STARTER"
  exit 1
fi

echo "Creating client folder: $DEST"
mkdir -p "$DEST/assets/css" "$DEST/assets/js" "$DEST/assets/images" "$DEST/secrets"

# Copy base-template
cp "$SRC_BASE/index.html" "$DEST/index.html"
cp "$SRC_BASE/assets/css/styles.css" "$DEST/assets/css/styles.css"
cp "$SRC_BASE/assets/js/main.js" "$DEST/assets/js/main.js"
cp "$SRC_BASE/config.local.example.js" "$DEST/config.local.example.js"
cp "$SRC_BASE/config.local.example.js" "$DEST/config.local.js"

# Retarget palette import: ../../palettes/ (one level less than base-template)
# base-template path is: ../../../palettes/<palette>.css (3 levels up)
# clients/<slug>/ path is: ../../../palettes/<palette>.css (also 3 levels up from assets/css/)
# Same depth — only the filename changes.
sed -i.bak "s|palettes/teal-navy.css|palettes/$PALETTE.css|g" "$DEST/assets/css/styles.css"
rm -f "$DEST/assets/css/styles.css.bak"

# Per-client README
cat > "$DEST/README.md" <<EOF
# $SLUG

- **Slug:** $SLUG
- **Specialty:** $SPECIALTY
- **Palette:** $PALETTE
- **Created:** $(date +%Y-%m-%d)

## Next steps

1. Fill \`config.local.js\` with real EmailJS + Callmebot keys.
2. Replace \`assets/images/\` placeholders with the real logo, hero, doctor, gallery.
3. Edit \`index.html\` — clinic name, address, services, FAQ.
4. Cross-reference with specialty starter: \`specialty-starters/$SPECIALTY/README.md\`.
5. Create matching Notion Pipeline CRM row.
6. Deploy to Hostinger — follow \`docs/hostinger-deploy.md\`.

## Inherited from specialty starter

See \`specialty-starters/$SPECIALTY/README.md\` for pick-list and copy slants.
EOF

# .gitignore inside secrets/ (belt-and-suspenders; root .gitignore already covers it)
echo '*' > "$DEST/secrets/.gitignore"

echo ""
echo "Done."
echo "  Folder:  $DEST"
echo "  Palette: $PALETTE"
echo "  Starter: $SPECIALTY"
echo ""
echo "Next:"
echo "  1) Fill $DEST/config.local.js with real keys."
echo "  2) Drop real images into $DEST/assets/images/"
echo "  3) Edit $DEST/index.html with clinic content."
echo "  4) Create the Notion CRM row for this client."
