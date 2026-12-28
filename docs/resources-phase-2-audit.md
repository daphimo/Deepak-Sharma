# Resources Phase 2: wishlist compatibility audit

Status: local source audit and stale-cache fix complete. Live Shopify verification remains pending. Phase 3 has not started.

## Result

**Compatible with documented changes, subject to live-store verification.** The current Cocopoco theme and wishlist app use matching product-handle strings and the same storefront app-proxy path. The original stale-cache defect was reproduced in the reviewed implementation and fixed. A Node integration harness now runs the theme sync asset against the actual backend request handler with mocked Shopify proxy authentication and Admin GraphQL. Local tests pass.

This does not verify a real signed Shopify proxy request, customer protected-data access, deployed app configuration, real Admin GraphQL behavior, or cross-device use on an installed store. Do not publish the account-sync guide until those checks pass.

## Repositories inspected

| Repository | Local state at start | Evidence |
| --- | --- | --- |
| `C:\Users\deepa\OneDrive\Documents\Projects\Cocopoco` | Clean working tree, branch `performance/mobile-cwv-optimization` | Current theme source, not the older archive or `docs/wishlist-flow.md` assumptions. |
| `C:\Users\deepa\OneDrive\Documents\Projects\wishlist-app` | Clean working tree, branch `main` | Current React Router app source, Prisma schema, tests, TOML and README. |

The local source differs from parts of the supplied archive summary/documentation. In particular, the app implementation validates product handles, while its README incorrectly described Product GIDs. The implementation is the source of truth; the backend README was corrected. The theme flow document was also updated to reflect current sync behavior.

## Verified implementation

| Concern | Source and symbols | Finding |
| --- | --- | --- |
| Browser storage and UI | Cocopoco `assets/wishlist.js`: `KEY`, `read`, `write`, click handler, `requestCard`, `addAll` | `shopify-wishlist` stores a comma-separated, de-duplicated list of product handles, capped at 250. Add/remove changes UI immediately. Wishlist cards load from `/products/{handle}?view=card`. The current/default variant ID is on the rendered card for Add all to cart; variant IDs are not the stored wishlist schema. |
| Theme configuration | Cocopoco `layout/theme.liquid` | Loads `wishlist.js` and `wishlist-sync.js`, sets `/apps/wishlist`, and provides a Liquid customer ID as a local cache-boundary marker. That browser value is not used as backend authorization. |
| Storefront API route | `wishlist-app/app/routes/api.wishlist.ts`: `loader`, `action` | GET and POST route to `createWishlistRequestHandler`; requests arrive through Shopify's configured app proxy. |
| Server validation and identity | `wishlist-app/app/wishlist.server.ts`: `normalizeWishlist`, `parsePostBody`, `assertFreshProxyTimestamp`, `customerGidFromRequest`, `createWishlistRequestHandler` | Handles must match letters/numbers/hyphens, with 250 maximum. Body size is 16 KiB. The Shopify SDK proxy authentication runs before reading signed `logged_in_customer_id`; timestamps older or newer than five minutes are rejected. A body `customerId` has no authorization effect. |
| Persistence | `wishlist-app/app/wishlist.server.ts`: `readWishlist`, `setWishlist`; `shopify.app.toml` | Reads and writes JSON handles to customer metafield `custom.wishlist` using Admin GraphQL `jsonValue` and `metafieldsSet(compareDigest)`. Guest data is not sent to the backend. |
| App session state | `wishlist-app/app/shopify.server.ts`, `prisma/schema.prisma` | Shopify app sessions use Prisma's SQLite `Session` model. This is separate from customer wishlist data. The schema points to `file:dev.sqlite`; production needs persistent storage with a single instance or a suitable session-store change. |

### Request and response contract

- Storefront URL: `/apps/wishlist`; app proxy forwards to `/api/wishlist`.
- `GET` for a guest returns HTTP 200 with `authenticated: false`, empty `wishlist`, and `revision: null`.
- `GET` for an authenticated customer returns `success`, `authenticated: true`, a handle array, and a compare digest revision or `null`.
- `POST` accepts `{ wishlist: string[], revision?: string | null, mode?: "replace" | "merge" }`. `replace` is the default and supports additions and removals. `merge` unions additions and retries a compare-digest conflict once.
- Guest POST returns 401. Stale revisions and unresolved compare-digest conflicts return 409 with the latest state. Other implemented failures include invalid JSON/request/handle/mode/revision (400), oversized request (413), proxy rejection (403), missing app context (503), customer absence (404), protected-data denial (403), GraphQL failure (502), and metafield write error (422). Unsupported methods return 405 with `Allow: GET, POST`.
- The backend uses `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`; no wildcard CORS response is added. The theme uses a relative same-origin fetch with `credentials: "same-origin"`. No separate CSRF token is implemented; app-proxy signature validation is the request-authentication boundary.

### Customer lifecycle and privacy boundaries

The Liquid ID only scopes browser cache state. The server derives a Shopify customer GID from the signed proxy query after `authenticate.public.appProxy(request)` succeeds. The Admin API token remains in the app session/server and is never sent to the theme. Same-customer retrieval is server-backed and does not require the same device; browser-only guest data remains on that browser profile.

The theme previously unioned the local and remote arrays on every signed-in initialization. A stale device could therefore resurrect a product removed elsewhere. `assets/wishlist-sync.js` now:

1. Merges an unowned guest list only on the first verified login in that browser.
2. Treats the server list as authoritative on later loads unless a same-customer pending delta exists.
3. Stores owner-scoped pending changes against a server baseline so offline additions/removals can be rebased after reload.
4. Clears the previous customer's cache, baseline and pending delta at logout/account-switch boundaries. Clicks made after a switch boundary while the new account's GET is pending are kept for that new account only.
5. Avoids converting blocked-storage UI events into accidental empty-list server writes, and announces account-sync failures through existing live regions.

Pending/baseline data lives in localStorage, not a secret store. It can be cleared with browser site data. No cookies, app tokens, private customer names, or customer IDs are added to API request bodies. The customer wishlist itself is customer data in Shopify. Current app routes define app-uninstalled and scopes-update webhooks, but no customer data request/redaction webhook handlers were found. Review protected customer data approval, privacy obligations, and webhook requirements before production distribution.

## Configuration and deployment findings

- `shopify.app.toml` maps `apps/wishlist` to `/api/wishlist` and defines `customer.metafields.custom.wishlist` as JSON.
- Declared scopes include `read_customers`, `write_customers`, and `write_app_proxy`, plus `write_products`, `write_metaobjects`, and `write_metaobject_definitions` from the app template. Review and minimize the extra scopes before distribution; no scope change was made in this audit.
- `app/shopify.server.ts` reads `SHOPIFY_API_KEY`, `SHOPIFY_API_SECRET`, `SHOPIFY_APP_URL`, and `SCOPES`; `SHOP_CUSTOM_DOMAIN` is optional. No `.env*` files or `node_modules` directory were present in the local wishlist-app repository. No secret values were inspected or copied.
- The checked-in app config still has `application_url = "https://example.com"`. No `.shopify` local app link or target store domain is present. The app has not been deployed or installed by this audit. A real installation must configure a hosted HTTPS URL, persistent session storage, required scopes/protected customer data access, app proxy and metafield definition, then authorize the app for the store.
- The theme repository has no package manifest or existing test runner. The new integration test uses Node's built-in test runner and imports the local sibling `wishlist-app` request handler.

## Distribution and licensing

The wishlist app's `package.json` has `private: true`. No license file was found in that repository. A public Git remote does not establish a license or permission to redistribute the app/theme code. No license terms are stated here.

## Tests and limits

| Check | Result |
| --- | --- |
| Wishlist backend `npm test` | Passed: 16 tests for handle validation, guest/auth behavior, invalid proxy auth, timestamp expiry, signed-query customer selection, metafield reads/writes, conflicts, error handling and method limits. |
| Cocopoco integration `node --experimental-strip-types --test tests/wishlist-sync.test.mjs` | Passed: 8 tests. Runs the actual theme sync asset against `createWishlistRequestHandler` with mocked app-proxy authentication and in-memory Admin GraphQL. Covers guest local-only behavior, first-login migration, stale-device deletion, account switch, clicks during switch GET, offline pending recovery, and blocked storage. |
| `node --check assets/wishlist-sync.js` | Passed. |
| Shopify AI Toolkit theme validator | Passed for `assets/wishlist-sync.js`: `assets/wishlist-sync.js passed all checks.` |
| Full app typecheck/lint/build | Not run: backend dependencies are not installed. No TypeScript backend source was changed. |
| Real Shopify store, two browsers/accounts | Not run: no target domain, local app link, configured `SHOPIFY_APP_URL`, deployed installation, or usable environment was present. Actual Shopify signature verification, protected-data scope approval, GraphQL CAS behavior and browser rendering remain unverified. |

The integration harness uses a fake valid-signature marker and mocked Admin GraphQL; it verifies the real backend handler's request/response contract, not Shopify's actual signature implementation or live data. No customer data was used.

## Changed files

- Cocopoco: `assets/wishlist-sync.js`, `tests/wishlist-sync.test.mjs`, `docs/wishlist-flow.md`.
- wishlist-app: `README.md` (corrected handles-vs-GIDs), `WISHLIST-FLOW.md`, `WISHLIST-TROUBLESHOOTING.md`.
- Portfolio: this audit report.

Phase 3 remains pending approval. Phase 4 must remain unpublished until the real-store verification above is completed.

## Later owner-reported status

For Phase 4, the owner stated that live Shopify verification had been completed separately and explicitly authorized the wishlist guide without asking for another live test. The Phase 2 results above remain a record of the local mocked integration checks performed during that audit. No live store identifiers or test logs were added to this workspace. See [the Phase 4 report](resources-phase-4.md) for how this distinction is carried into the guide.
