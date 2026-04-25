# Heroes — pending variants

- [x] `classic-split.html` — text left, image right. Default.
- [ ] `centered-minimal.html` — typography-dominant, no photo, for premium specialties (esthétique, dermato).
- [ ] `image-dominant.html` — full-bleed photo background, text overlay. For high-trust referral practices.

When building a new variant:
1. Name the outer section with a modifier class, e.g. `.hero.hero--centered`.
2. Add only the modifier-specific CSS to `base-template/assets/css/styles.css` under a commented "Hero variants" block.
3. Document required images and config in the HTML comment header.
