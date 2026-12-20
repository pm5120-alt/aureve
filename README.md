# AUREVÉ — Jewellery Beyond Time

An original premium jewellery storefront concept for Devharbour’s UI Design & Animation Challenge. **Rare by nature** is the revised direction: a monumental oxblood hero, a floating ring, atmosphere controls, portrait-led storytelling, expanding collections and an emerald photographic viewing room.

## Run locally

Requires Node.js 22.12+ and npm. Tested here with Node 26.6.0.

```sh
npm ci
npm run dev
```

Open the address printed by Vite (normally http://localhost:5173).

```sh
npm run build
npm run preview
```

The production website is in `dist/`. Serve that folder over HTTP; opening `index.html` directly with `file://` is unsupported. Deploy to a static host at the domain root using build command `npm run build` and output folder `dist`. No environment variables, database, payment service, or API keys are needed.

GitHub: https://github.com/pm5120-alt/aureve  
Live site: https://aureve-bay.vercel.app/

## Implemented experience

- Transparent hero ring, oversized layered type, pointer depth, Golden hour / After dark atmosphere switch and circular collection action.
- Four collections: Solstice, Éternité, Verdant and Halo, with filter controls, prices, panels that expand on hover or keyboard focus, and product details.
- The Prism: two generated photographic studies, viewpoint switching, 2× inspection and pointer-controlled magnification. It is not a 3D renderer. Generated alternate views vary in their exact geometry.
- Product dialog: image gallery for Solstice, selectable imagined finish, ring sizes, specifications, wishlist and add-to-box actions. The photography stays yellow gold when a finish is selected; the UI labels this explicitly.
- A jewellery-box bag with item images, selected variants, totals, removal, empty state and local-device persistence.
- Search, saved pieces, mobile navigation, keyboard modal focus containment, Escape dismissal and focus restoration.
- Scroll reveals, an atelier image mask, progressive scroll-linked photographic movement and reduced-motion support.
- Eight original optimized WebP images and locally hosted WOFF2 fonts. No external runtime requests are needed.
- A portrait-led manifesto, scroll-linked typographic ribbon and keyboard-operable photographic exposure control.

The products, prices, material descriptions and maison are fictional. The atelier image is generated; it does not document a real workshop. There is no checkout or real order processing.

## Structure

```text
src/App.tsx               page composition, dialogs and interaction state
src/data.ts               fictional catalogue and price formatting
src/components/Icon.tsx   original inline interface icons
src/style.css             base responsive design and motion system
src/rare.css              revised expressive art direction
src/components/RareHero.tsx hero composition and atmosphere controls
src/components/Manifesto.tsx portrait-led editorial section
public/images/            eight optimized original photographs
public/fonts/             self-hosted fonts and their OFL licenses
tests/                    browser and automated accessibility checks
artifacts/                screenshots, test results and local metrics
DESIGN.md                 concept and design decisions
JUDGE-DEMO.md              90-second presentation script
ATTRIBUTION.md             image provenance and font licensing
VERIFICATION.md            checks, observations and limitations
asset-sources.json         exact generation prompts and original file pointers
asset-sources-v2.json      additional hero and portrait generation prompts
```

`prepare-assets.mjs` and `localize-fonts.mjs` are asset-production utilities. Assets are already included: neither utility is required to run or build the site. The image utility’s source paths refer to the original authoring machine.

## Browser checks

With the dev server running at port 5173:

```sh
npx playwright install chromium
npm test
```

Tests capture all major sections at 360, 390, 768, 1024 and 1440 pixels. `measure.mjs` measures a production preview at port 4173 and writes `artifacts/performance.json`. Measurements are local observations, not Lighthouse or real-user scores.

## Submission notes

The supplied screenshots establish a six-hour jewellery UI challenge emphasizing design and animation, with functionality not required. They do not provide a submission endpoint, hosting mandate, or permitted-tool/AI policy. Check the organizer’s actual submission rules before submitting. No official score, ranking, certification, or prize claim is made.
