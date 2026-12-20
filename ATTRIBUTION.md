# Assets and attribution

## Generated imagery

All eight photographs in `public/images/` were generated specifically for this project using the built-in OpenAI image-generation tool and converted to WebP with Sharp. No third-party jewellery product photographs, event screenshots, student names, or WhatsApp content were incorporated into the website.

| Asset | Use |
| --- | --- |
| hero.webp | Sunlit Solstice ring and collection/product image |
| necklace.webp | Éternité pendant |
| emerald.webp | Verdant ring |
| earrings.webp | Halo earrings |
| prism.webp | Solstice studio photographic study |
| atelier.webp | Fictional artisan editorial image |
| solstice-cutout.webp | Transparent floating hero ring, revised direction |
| campaign.webp | Fictional adult editorial portrait, revised direction |

The two revised assets were generated with the built-in tool; their exact prompts and original paths are in `asset-sources-v2.json`. The campaign does not portray a real model or an actual brand campaign.

Exact prompts and original generated file paths are recorded in `asset-sources.json`. Images are AI-generated concept art, not evidence of real products, gemstones, certifications, or craftspeople. Alternate Solstice views are interpretive and do not preserve exact physical geometry. No exclusive copyright or third-party certification is claimed. Use of generated outputs remains subject to the applicable OpenAI terms and the event’s rules.

## Fonts

Cormorant Garamond and DM Sans were obtained from Google Fonts and are self-hosted. Both use the SIL Open Font License 1.1. License files are included as `public/fonts/Cormorant-OFL.txt` and `public/fonts/DMSans-OFL.txt`.

Source repositories:

- https://github.com/google/fonts/tree/main/ofl/cormorantgaramond
- https://github.com/google/fonts/tree/main/ofl/dmsans

Interface icons are simple original inline SVG paths. No branded icon or logo assets were copied.

## Reference research

Background research considered the emphasis on proportion and collection identity discussed in [Cartier’s Principles of Design](https://www.youtube.com/watch?v=-GoS50VfSMo) and the distinction between heritage and expressive collections in [Kering’s Boucheron profile](https://www.kering.com/en/houses/jewelry/boucheron/). No design, code, animation or media assets from these sources were copied.

## Code dependencies

React and React DOM are MIT-licensed; Vite and TypeScript are development/build dependencies. The npm lockfile records the actual resolved versions. Playwright, axe, Prettier and Sharp are development tools and are not shipped as frontend libraries. Their upstream licenses remain with those packages.
