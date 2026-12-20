# Verification record

## Build and dependencies

- `npm run build` — passed: TypeScript and Vite production compilation.
- `npm audit` — zero reported vulnerabilities in the resolved dependency tree.
- Production JavaScript: 246.19 kB, 76.62 kB gzip estimate from Vite.
- Production CSS including font definitions: 40.21 kB, 8.91 kB gzip estimate.
- All eight WebP photographs combined: approximately 1,119 kB decimal. Three WOFF2 files: approximately 114 kB. Browser transfer depends on lazy loading, caching and hosting compression.

## Browser checks

Playwright runs Chromium on Windows. The checks cover:

1. Rendered layouts at 360, 390, 768, 1024 and 1440 pixels; no horizontal page overflow, broken image assets or page-level JavaScript exceptions observed.
2. Collection filtering, product opening, finish and ring size selection.
3. Adding to the jewellery box, persistence after reload, removal and empty state.
4. Search and saved-piece discovery.
5. Mobile navigation and Prism magnification controls.
6. Keyboard Tab wrapping in the product modal, Escape dismissal and focus restoration.
7. Photographic perspective changes, atelier notes and reduced-motion behavior.
8. Automated axe WCAG A/AA checks on the page, product dialog, search dialog and empty jewellery box, with no detected violations in the tested states.

Automated checks are not a complete accessibility certification. Physical touch devices, Safari, Firefox and a screen reader were not tested. UI motion was inspected through browser screenshots and the tested transitions; sustained frame rate was not measured.

## Local production measurements

`artifacts/performance.json` records a single fresh browser page per viewport, against local Vite production preview without network or CPU throttling:

| Viewport | LCP | CLS | DOM content loaded |
| --- | ---: | ---: | ---: |
| 390 × 900 | 324 ms | 0.000753 | 62.1 ms |
| 1440 × 900 | 236 ms | 0.000486 | 30.9 ms |

These are local laboratory observations. They are not Lighthouse scores, hosted-site benchmarks, or field Core Web Vitals. Measurements apply to the revised Rare by nature build before a nonvisual heading-container correction.

## Visual review and evidence

The `artifacts/` folder includes hero, introduction, collections, Prism, atelier and full-page screenshots at all five widths. It also contains mobile product and jewellery-box screenshots. Review corrected the mobile image seam, desktop crop, label alignment, section-heading reveal and footer contrast. A separate keyboard test exposed and verified the correction to modal focus wrapping.

## Deliberate limits

- Public deployment: https://aureve-bay.vercel.app/ (Vercel). No actual competition submission was made.
- No backend, account, checkout, payment or real gemstones/certification claims.
- Prism is generated photography, not a rotatable 3D model.
- Finish controls update the saved selection, not the photo's metal color.
- Bag and wishlist persist on the current browser/device only.
- The supplied event material does not confirm AI/tool policies or submission requirements.

## Rare by nature revision

The revised experience adds a transparent ring hero with pointer depth, Golden hour / After dark atmosphere controls, an original campaign portrait, expanding collection panels and a photographic exposure slider. Browser tests exercise these new controls alongside the original shopping, modal, responsive and accessibility checks. New screenshots include the dark hero and an expanded collection panel.


Final revised-build regression: 10 tests passed, zero failed (Chromium).
