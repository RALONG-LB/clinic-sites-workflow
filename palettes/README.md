# Palettes

Each palette is a single CSS file that defines the same set of custom properties — swap the import in `styles.css` to retheme the whole site.

| File | Recommended specialty | Mood |
|---|---|---|
| `teal-navy.css` | Généraliste, médecine interne | Calm, trustworthy — default |
| `rose-cream.css` | Gynécologie, pédiatrie douce | Warm, reassuring |
| `deep-blue-silver.css` | Radiologie, laboratoires d'analyses | Precise, technical |
| `mint-white.css` | Dentistes, orthodontie | Fresh, clean |
| `purple-gold.css` | Esthétique, dermatologie | Premium, elegant |

## Variable contract

Every palette defines the same 20 variables. Components and base styles reference these only — no raw hex colors outside palette files.

```
--color-primary           main brand color, CTAs, links
--color-primary-dark      hover/pressed states
--color-primary-light     subtle highlights, badges

--color-secondary         deep neutrals, footer, nav text
--color-secondary-dark    shadows and strongest contrast
--color-secondary-light   mid-tone section backgrounds

--color-accent            single accent — alerts, small highlights

--color-bg                main background
--color-bg-alt            alt section background
--color-bg-muted          cards, subtle panels

--color-text              default body text
--color-text-muted        secondary copy
--color-text-inverse      text on dark backgrounds

--color-border            hairlines and dividers
--color-success           success feedback
--color-warning           warning feedback
--color-error             error feedback
```

## How to use in a client site

In `clients/<slug>/assets/css/styles.css`, the first `@import` selects the palette:

```css
@import url('../../../../palettes/teal-navy.css');
/* or */
@import url('../../../../palettes/rose-cream.css');
```

Swap the filename, reload — the whole site retones.

## Adding a new palette

1. Copy `teal-navy.css` and rename.
2. Override every variable — keep the contract list complete.
3. Run WCAG contrast check on `--color-primary` against `--color-text-inverse` (4.5:1 minimum for body text).
4. Document mood + specialty fit in the comment header.
5. Add a row to the table above.
