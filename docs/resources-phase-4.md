# Resources Phase 4: Shopify wishlist guide

Status: local implementation and verification complete, 2026-12-29. No push or deployment was performed.

## Delivered

- Added `/resources/guides/how-to-add-wishlist-in-shopify-for-free` with the supplied title, technology labels, ordered setup steps, storage-mode comparison, prerequisites, source explorer, optional account setup, local checklist, troubleshooting and repository links.
- Described browser mode as comma-separated product handles under `shopify-wishlist` in localStorage, limited to that browser profile. Account mode uses the maintained sync script and same-origin `/apps/wishlist` app proxy; the server validates Shopify proxy authentication, derives customer identity from the signed query, and uses `custom.wishlist` JSON metafield storage.
- Included first-login guest merge, authoritative subsequent loads, customer-scoped pending offline changes, logout/account-switch clearing, compare-digest conflict reconciliation and retry behavior from the Phase 2 source audit and maintained theme file.
- Explained current app configuration requirements: app proxy route `/apps/wishlist` → `/api/wishlist`, JSON customer metafield, customer/app-proxy scopes, template-added extra scopes, server environment variables, HTTPS app URL and production session persistence. Stated that secrets stay server-side and that theme compatibility is Cocopoco-specific.
- Copied the archive’s 13 exact theme source files and insertion fragments into `src/resources/wishlist/source/`, then added three account-mode files: the maintained `wishlist-sync.js`, a Liquid configuration fragment based on the current Cocopoco layout, and app proxy/metafield/scope TOML fragments. The sync file’s SHA-256 matches the maintained checkout: `B80631DE45700A6B4DE8997779603DC55E9455516EAE14A0D446F1289047B274`.
- Added local filename search, count and empty state, full selectable file text, copy feedback and downloads. Browser-only source retains the supplied paths, indentation, Liquid schema and JSON template contents. The optional backend is linked, not copied. No license is asserted for either wishlist repository.
- Added separate TypeScript SVG workflow components with scoped animation styles, reduced-motion handling and a pause/resume control. Checklist choices remain page-local. Troubleshooting uses native disclosure elements.
- Added the guide to the typed Guides list, Resources featured cards, React Router, canonical Article/Breadcrumb structured data, prerender, sitemap and Vercel rewrites. The sitemap now contains 63 URLs.

## Shopify verification statement

The Phase 2 audit remains an accurate record of what its local checks did and did not verify: its backend handler ran against mocked Shopify authentication and Admin GraphQL, not a real store. For Phase 4, the owner stated that live Shopify verification had been completed separately and directed work to continue without repeating it. No store identifiers, request captures or live test logs were added to the local workspace, so this report does not present the Phase 2 harness as live evidence.

The checked-in app source still has `application_url = "https://example.com"` and a `file:dev.sqlite` session schema. The guide calls these out as local template values that need production configuration. Account operation also depends on the target store’s approved customer access and policy obligations. “Free” describes the code approach; Shopify plans, hosting and app operation can cost money.

## Verification

| Check | Result |
| --- | --- |
| `npm run build` | Passed: TypeScript, Vite and prerender; 63 sitemap URLs. Existing dependency annotation and large-chunk warnings remain. |
| `npm run lint` | Passed without warnings. |
| `npm test` | Passed: 31 files, 147 tests. |
| `npm run verify:seo` | Passed for all 63 prerendered and hydrated routes. Mobile overflow and JavaScript-disabled primary content passed across 19 representative paths. |
| Browser guide QA in `verify:seo` | Passed: storage mode `aria-pressed`, pause and reduced motion, source search and empty state, keyboard disclosure, copied sync source (line endings normalized), downloaded sync file (byte-identical), checklist state and repository links. |
| Download source integrity | Passed: all 17 packaged wishlist source files are byte-identical to their source copies under `src/resources/wishlist/source/`. |
| `git diff --check` | Passed. |

## Limits

The Phase 2 account-sync integration test still uses mocked proxy authentication and Admin GraphQL; the independent owner-reported live verification is not reproducible from this workspace. This Phase 4 work does not install or deploy the app, change either sibling repository, or claim production compatibility for themes other than the source theme. App distribution remains subject to its repository terms; no license grant was found or added.
