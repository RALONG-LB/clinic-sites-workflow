# Components library

Copy-paste HTML fragments. Each category has multiple variants — pick one per client site. All variants rely only on `var(--color-*)` from the active palette, so swapping palette retones them all.

## Inventory (target)

| Category | Variants planned | Status |
|---|---|---|
| `heroes/` | 3 (classic-split, centered-minimal, image-dominant) | 1 sample + 2 stubs |
| `services/` | 3 (grid, icon-list, cards-with-price) | 1 sample + 2 stubs |
| `team/` | 2 (single-doctor, multi-doctor) | 1 sample + 1 stub |
| `testimonials/` | 2 (slider, grid) | 1 sample + 1 stub |
| `faq/` | 2 (accordion, tabbed) | 1 sample + 1 stub |
| `footers/` | 3 (minimal, three-col, four-col) | 1 sample + 2 stubs |

## How to use

1. Open the target component file — each contains a complete HTML fragment.
2. Copy into the matching section of `clients/<slug>/index.html`.
3. Fill in clinic-specific text (or better: replace with content generated via `docs/claude-prompts.md`).
4. Never hardcode a color hex — if something needs a new color, add a variable to the palette files.

## Adding a new variant

Each variant is one `.html` file, a fragment (not a full document). Start with:

```html
<!-- Variant: centered-minimal
     Use case: high-end specialists (esthétique, dermato) where the hero is mostly typography.
     Required images: none.
     Required config: clinic.name (for headline swap). -->

<section class="hero hero--centered">
  ...
</section>
```

Add a matching class in `base-template/assets/css/styles.css` (or a new section file referenced from it). No inline styles.
