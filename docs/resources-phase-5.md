# Resources Phase 5: Wishlist App resource

Status: local implementation and verification complete, 2026-12-29. No push or deployment was performed.

## Delivered

- Added `/resources/free-code/wishlist-app` and linked it from Free Code, the Resources hub, and the Phase 4 storefront wishlist guide. It includes a section index, app architecture, requirements, local setup, configuration notes, API reference, security and permissions, deployment notes, quality checks, troubleshooting and related links.
- Reviewed the current `wishlist-app` checkout and described the observed Node.js 22.12+ runtime, July 2026 Shopify API setting, `/apps/wishlist` proxy to `/api/wishlist`, `custom.wishlist` customer JSON metafield, app commands, and SQLite Prisma session store. The app TOML URL remains an example value and needs deployment configuration.
- Kept the API explorer local and synthetic. Read, write, conflict and guest examples do not call Shopify or a real store. The page identifies the short storefront client as illustrative and directs production use to the maintained sync layer documented in the companion guide.
- Packaged the eight reference examples under `src/resources/wishlist-app/examples/` and expose them as copyable/downloadable examples. Prerender packaging checks compare each published example byte-for-byte with its source.
- Documented that the app proxy identity must be verified server-side, secrets stay server-side, customer access requires applicable Shopify approval, and scope changes require reauthorization. The current app configuration contains customer/app-proxy scopes plus product and metaobject scopes; users should review the actual target app scopes.
- Flagged the supplied Dockerfile order: it installs with `npm ci --omit=dev` before running the build even though the build tooling is in devDependencies. The resource does not claim that container flow was verified. It also calls out persistent session storage needs and the absence of a stated repository license grant.
- Added an animated SVG architecture diagram with a pause control and reduced-motion behavior. Added typed resource metadata, route SEO with Article and Breadcrumb schema, prerendering, sitemap inclusion and a Vercel rewrite. Sitemap count is now 64 URLs.

## Verification

| Check | Result |
| --- | --- |
| `npm run build` | Passed: TypeScript, Vite and prerender; 64 sitemap URLs. Existing dependency annotation and large-chunk warnings remain. |
| `npm run lint` | Passed. |
| `npm test` | Passed: 32 files, 150 tests. |
| `npm run verify:seo` | Passed: all 64 prerendered and hydrated routes. Mobile overflow and JavaScript-disabled primary content passed on 20 representative paths. |
| Hydrated wishlist app QA | Passed: synthetic guest case, no `/apps/wishlist` request, pause/reduced-motion behavior, and downloaded setup example byte-for-byte. |
| API explorer unit test | Passed: synthetic guest case updates locally and does not call `fetch`. |
| App example integrity | Passed: prerender verifier compared all eight packaged examples byte-for-byte with source files. |
| `git diff --check` | Passed. |

## Limits

The wishlist app repository’s test harness uses mocked Shopify authentication and Admin GraphQL; that is not live-store evidence. This phase did not repeat Shopify live verification, install or deploy the app, push changes, or modify the sibling wishlist-app checkout. The supplied Dockerfile build sequence remains unverified and needs correction before relying on that container flow. Review the app repository’s distribution terms before reuse because no license grant was found.
