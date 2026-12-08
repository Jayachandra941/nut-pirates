# NUT PIRATES

A static, single-page showcase for Dates Treasure and All Treasure Mix. The site uses React, Vite, TypeScript, Tailwind CSS, and GSAP. The production build serves HTML, CSS, JavaScript, images, and fonts from `dist/`.

## Local development

Use Node.js 24.x and npm 10 or later. The production checks used Node.js 24.18.0 and npm 11.16.0.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the committed lockfile for repeatable installs. When changing dependencies, update `package.json` and `package-lock.json` together.

## Validate and preview

```sh
npm run lint
npm exec -- tsc -b
npm run build
npm run preview -- --host 127.0.0.1
```

The build checks TypeScript and writes static files to `dist/`. Open the preview URL printed by Vite to verify the production build locally.

## Component and motion architecture

- [SiteLayout.tsx](src/components/layout/SiteLayout.tsx) owns the sticky navigation, main landmark, and footer. [App.tsx](src/App.tsx) composes the hero, product campaigns, ingredients, and story.
- [ProductFeature.tsx](src/components/product/ProductFeature.tsx) and [ProductImage.tsx](src/components/product/ProductImage.tsx) render both campaigns from typed product data. [IngredientField.tsx](src/components/product/IngredientField.tsx) renders decorative imagery from the scene configuration in [ingredientScenes.ts](src/data/ingredientScenes.ts).
- [useShowcaseMotion.ts](src/hooks/useShowcaseMotion.ts) scopes the hero timeline and section ScrollTriggers to the site layout. [campaignMotion.ts](src/hooks/campaignMotion.ts) and [ingredientMotion.ts](src/hooks/ingredientMotion.ts) handle product and ingredient depth. Scroll, floating, and pointer effects use separate transform layers. Reduced-motion mode leaves each section in its static layout.
- Responsive WebP preloads prioritize the two hero packets. Below-the-fold products and decorative imagery use lazy loading. The display font is preloaded, and all fonts are served locally.

## Manage products and assets

- Edit product names, prices in INR, net weights in grams, quantities, ingredient categories, and descriptions in [src/data/products.ts](src/data/products.ts). The data feeds the hero, product features, and ingredients section. Keep the existing product IDs stable.
- Keep the supplied originals intact under `assets-original/`. Place approved WebP derivatives in `public/images/products/` using the product ID and the existing 256, 384, 512, and 768 px width naming convention. Preserve the artwork, aspect ratio, and transparency. Update the stored height if the 768 px image dimensions change. See [ASSETS.md](ASSETS.md).
- Contact and social destinations are configured in `contactLinks` in [src/data/site.ts](src/data/site.ts). The footer currently includes hello@nutpirates.com.
- Keep [ASSET_SOURCES.md](ASSET_SOURCES.md) and the public photo credits in sync when updating ingredient cutouts. The All Treasure Mix scene renders only explicitly approved ingredient associations.

## Deploy to Vercel

After the owner approves the release, import the Git repository into Vercel and use the repository root as the project root. If the local repository has no commit or remote yet, commit the reviewed source, assets, and lockfile and push them to the owner's chosen Git remote before importing.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Node.js version | 24.x |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

[vercel.json](vercel.json) defines the framework and build settings. The site's internal navigation uses URL fragments. The static build needs no server, credentials, or required environment variables. If the final public URL is known, set the existing optional `SITE_URL` at build time to generate absolute Open Graph URLs. [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build)

Approve the first hosted deployment before creating it. Verify the hosted page, anchors, images, and sharing metadata before promoting a preview to production.

## Owner approval before launch

- Confirm the final prices, pack weights, and Dates Treasure count against the packaging being sold.
- The All Treasure Mix packet artwork visibly states **“5gm Protein”**. Confirm that the claim is substantiated for the final product and confirm its serving basis. Supply approved replacement artwork before launch if the claim cannot be verified.
- The All Treasure Mix showcase uses the approved collection: almonds, cashews, dates, pumpkin seeds, sunflower seeds, golden raisins, and black raisins. Verify final label wording and applicable allergen information against approved packaging before publishing label or allergen claims. Conflicting source ingredient references remain outside the public build.

## Repository layout

```text
assets-original/         Source artwork and internal ingredient references
public/
  images/                Brand and responsive product derivatives
  robots.txt
src/
  assets/fonts/          Self-hosted fonts and licenses
  components/            Layout, product, and reusable UI
  data/                  Product and site configuration
  hooks/                 GSAP and ScrollTrigger setup
  sections/              Page sections
  styles/                Global styles and design tokens
  types/                 Product types
  utils/                 Responsive image helpers
  App.tsx
  main.tsx
AGENTS.md
ASSETS.md
README.md
index.html
package.json
package-lock.json
eslint.config.js
tsconfig*.json
vite.config.ts
vercel.json
dist/                    Generated build output, ignored by Git
```
