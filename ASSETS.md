# Brand assets

The files in `assets-original/` are the source of truth. Keep public derivatives separate.

| Original | Production mapping | Treatment |
| --- | --- | --- |
| `dates-treasure.webp` | `public/images/products/dates-treasure-{256,384,512,768}.webp` | Transparent WebP in four widths |
| `all-treasure-mix.webp` | `public/images/products/all-treasure-mix-{256,384,512,768}.webp` | Transparent WebP in four widths |
| `nut-pirates-logo.webp` | `public/images/brand/nut-pirates-logo.webp`, `public/images/brand/nut-pirates-logo-160.webp` | Original-sized copy for sharing and a smaller derivative for navigation and favicon |
| `ingredients-reference-01.webp` | Internal reference in `assets-original/` | Withheld from production |
| `ingredients-reference-02.webp` | Internal reference in `assets-original/` | Withheld from production |

The product files have genuine transparency. Their responsive exports use proportional resizing and high-quality WebP with full-quality alpha. The warm display surfaces are CSS. The packaging artwork, including printed text, is presented as supplied.

The ingredient references disagree on composition and quantities and remain outside the public build. The approved All Treasure Mix collection is almonds, cashews, dates, pumpkin seeds, sunflower seeds, golden raisins, and black raisins. Do not infer quantities from the references; keep exact ingredient quantities and standalone nutrition claims out of product data and site copy until verified against the final label.

The shared hero and Dates Treasure scene use licensed ingredient photographs. See [ASSET_SOURCES.md](ASSET_SOURCES.md) for the source, treatment, and usage scope of each cutout.

Manrope and Barlow Black are self-hosted as Latin WOFF2 files from Fontsource. Their SIL Open Font Licenses are stored beside the files in `src/assets/fonts/`.

Set `SITE_URL` to the public page URL at build time to generate absolute Open Graph page and image URLs. Local builds use the relative share image path and omit the Open Graph page URL.
