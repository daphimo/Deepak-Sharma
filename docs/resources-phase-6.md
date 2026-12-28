# Resources Phase 6: final quality review

Status: local review complete, 2026-12-29. No push or deployment was performed. Live Shopify behavior was not repeated, per owner instruction.

## Scope and route inventory

Reviewed the Resources hub and category routes, both interactive resource pages, both wishlist pages, the install guide and `/certificate`. The router and generated sitemap also include `/resources/guides/install-shopify-liquid-sections`, which was added to the review. The listed published URLs remain distinct; `/certificate` remains a route and Vercel static rewrite. Public navigation has no Credentials item. One `ReactLenis` root is mounted by `ScopedLenisLayout` around the Resources routes; its reduced-motion options set `lerp: 1` and disable smooth wheel behavior.

## Issues fixed

- Raised the category search and wishlist source-search placeholder color from `text-white/40` to `text-white/60`. Against the `#151713` field background, the approximate contrast moves from 3.84:1 to 7.04:1. Added regression assertions to the resource editorial and wishlist guide tests.
- Extended hydrated browser QA to select the API explorer’s Read, Write, Conflict and Guest states, assert each synthetic status and verify no `/apps/wishlist` request occurs.

No repository source examples or Shopify behavior were changed.

## Commands and results

| Command | Result |
| --- | --- |
| `node --test <phase-6-kit>/check-routes.test.mjs` | Passed: 3 tests, 0 failures. Covers matching metadata, a canonical mismatch and refusal of a non-local host. |
| `pnpm build` | Passed: TypeScript, Vite, service worker and prerender. 64 sitemap URLs. |
| `pnpm lint` | Passed. |
| `pnpm test` | Passed: 32 files, 150 tests. |
| `pnpm verify:seo` | Passed: 64 unique sitemap URLs and hydrated metadata on all 64 routes. Prerender verification checked route metadata, schema, links, Vercel rewrites and packaged source integrity. |
| `git diff --check` | Passed. Git printed line-ending normalization notices for existing modified files; no whitespace errors. |

The production build retains the existing Rollup notices for two Zod `@__PURE__` comments and the large-chunk warning (`three.module` is about 704 kB minified). No dependency changes were made.

## Browser review evidence

- Used local `pnpm preview` at `http://127.0.0.1:4173`. A Playwright pass checked 11 route pages, including the additional install guide and `/certificate`, at 320, 375, 768 and 1280 px: 44 route/viewport combinations passed their HTTP, one-H1, main-landmark and horizontal-overflow assertions. The project SEO browser suite independently checked Resources mobile overflow at 320, 375, 768 and 1280 px, and primary content with JavaScript disabled on 20 representative routes.
- Confirmed the mobile navigation closes on Escape and returns focus to its trigger. Category search reaches the no-results state; Instructions shows its empty state. Wishlist guide to app navigation and browser Back restored the prior guide route.
- Confirmed API Read, Write, Conflict and Guest examples update their selected state and synthetic response without an app-proxy request. The project browser suite also verified architecture pause, reduced-motion SVG fallback, wishlist guide mode and checklist behavior, keyboard disclosure, exact-source copy/download and source search.
- Entered a sentinel value in the redirect validator’s CSV text field and observed no request containing that value. The tool describes its mapping input as local-only. Liquid download bytes were compared with the maintained source, and the project verifier checks all 17 wishlist guide source files and all 8 wishlist app examples byte-for-byte.
- Checked route headings and canonical metadata through the project’s prerender and hydration verifier. Mobile focus and the source controls expose visible focus styles in the rendered components. No automated contrast scanner was available; the two identified placeholder pairs were calculated and corrected as listed above.

## Local preview smoke checker limitation

The supplied `check-routes.mjs http://127.0.0.1:4173` exited 1 with 10 canonical-path mismatches. Vite preview serves the root SPA shell for extensionless nested paths such as `/resources/free-code`; requesting the directory path with a trailing slash serves its prerendered `index.html`. The same build contains the expected nested prerendered documents, and `vercel.json` maps the extensionless paths to those documents; `verify:seo` validates those files and rewrites. The local Vite preview does not apply Vercel’s rewrite rules, so this kit smoke check does not establish the deployed host’s extensionless direct-load behavior. No deployment was available or attempted. Local preview also logs a 404 for Vercel Speed Insights’ `/_vercel/speed-insights/script.js`, which is not served by Vite preview.

The preview runs without production analytics wiring and therefore does not validate production analytics. Shopify was not contacted. Customer identity, storage, proxy path, revision and licensing descriptions were compared against the local app and theme source already reviewed in Phases 2–5; the `server.env.example` contains placeholders only, not real credentials or customer data.

## Final status

All required local project checks passed. The supplied optional route smoke checker’s Vite preview limitation remains as documented above. Current working-tree changes include prior Phases 2–5 plus the Phase 6 report, two search-placeholder class changes, two test assertions and the expanded hydrated API explorer verification. No work was performed outside the local workspace, and no production settings or live stores were changed.
