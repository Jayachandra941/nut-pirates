# NUT PIRATES

## Project scope

- Build a static, responsive showcase for the two NUT PIRATES snack products.
- Keep the site frontend-only. Backend services, databases, authentication, carts, checkout, and payments are out of scope.
- Use verified brand and product information. Never invent contact details, nutrition claims, ingredients, or testimonials.
- Keep dependencies focused on React, Vite, TypeScript, Tailwind CSS, GSAP with ScrollTrigger and `@gsap/react`, Lucide React, and development tooling. Use npm and commit the lockfile.

## Architecture

- Use `src/main.tsx` as the React entry point and `src/App.tsx` to compose page sections.
- Put shared shells in `src/components/layout`, generic UI in `src/components/ui`, and reusable product UI in `src/components/product`.
- Put page sections in `src/sections`, reusable React hooks in `src/hooks`, shared domain types in `src/types`, and pure helpers in `src/utils`.
- Keep product data in one typed source in `src/data`. Render it through reusable components with typed props.
- Keep global styles and theme tokens in `src/styles`. Use Tailwind's official Vite plugin and CSS-first configuration.
- Keep original assets in `assets-original/` byte-for-byte. Put serving copies or derived assets in `public/images/products`, `public/images/ingredients`, or `public/images/brand` as appropriate.

## Quality

- Maintain TypeScript strict mode and fix ESLint errors at the source.
- Use semantic HTML, accessible names, meaningful image alternatives, visible keyboard focus, and readable contrast. Check layouts at narrow and wide widths.
- When a later phase calls for animation, scope GSAP with `useGSAP`, clean up animation state and ScrollTriggers, and respect reduced-motion preferences.
- Run `npm run build` and `npm run lint` before completing changes.
