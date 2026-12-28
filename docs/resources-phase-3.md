# Resources Phase 3: editorial integration

Status: local implementation and verification complete, 2026-12-29. No push or deployment was performed.

## Delivered

- Reworked `/resources` around the “Build with clarity.” hero, a labelled workflow SVG, four numbered category links, featured resources and a short explanation of the resource types.
- Added category-local search, result counts and no-match recovery for Free Code, Guides and Tools. Instructions has a clearly labelled empty state that links to Guides.
- Published only material backed by the local reviewed resources: the Liquid section library under Free Code, the redirect validator under Tools, and the new `/resources/guides/install-shopify-liquid-sections` article under Guides. The article uses the exact existing Liquid source for copy/download, describes backup, theme-editor placement, verification and rollback, and states the limits of the existing Theme Check evidence.
- Kept both existing interactive resource pages and their code, preview, validator, download and privacy behavior intact. The wishlist integration content remains unpublished because the live-store evidence recorded in Phase 2 is not available.
- Added an accessible mobile navigation button with `aria-expanded`, Escape-to-close and focus return. Desktop navigation routes and the Credentials page route remain available.
- Added canonical metadata and Article/Breadcrumb structured data for the new guide, then added its route to React Router, production prerender, sitemap validation and Vercel static rewrites. The sitemap now contains 62 routes.
- Added a targeted header test for mobile menu keyboard behavior and editorial tests for category search and the guide’s source/download controls.

## Verification

| Check | Result |
| --- | --- |
| `npm run build` | Passed: TypeScript, Vite and prerender; 62 sitemap URLs. Existing dependency annotation and large-chunk warnings remain. |
| `npm run lint` | Passed without warnings. |
| `npm test` | Passed: 30 files, 143 tests. |
| `npm run verify:seo` | Passed for all 62 prerendered and hydrated sitemap routes. Mobile overflow and JavaScript-disabled primary-content checks passed across 18 representative paths. |
| `git diff --check` | Passed. |

## Limits

The SVG workflow illustration is static, so it needs no pause control or reduced-motion exception. The source code and setup instructions are based on the existing section files and audit notes; no Shopify store was configured for this phase. The installation guide does not claim compatibility with a specific storefront theme. Existing Phase 2 live-store verification is still required before publishing wishlist integration content.

## Later status

Phase 4 adds the wishlist integration guide after the owner reported separate live Shopify verification. The guide and its local tests do not claim that the Phase 2 mocked harness performed live verification. See [the Phase 4 report](resources-phase-4.md).
