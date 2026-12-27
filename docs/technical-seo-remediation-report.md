# Technical SEO remediation report

## Scope and architecture

The repository is a React 19 and Vite application deployed as static files. The existing build already queried the public project table and wrote route snapshots, but article snapshots were reduced to section summaries and did not include the article topic taxonomy. The build now uses Vite's SSR module loader and React static rendering for the shared article components, with the existing local JSON/blog inventory and public project records as inputs. This preserves the current framework and canonical article slugs.

No Google Search Console account, DNS record, or external profile was changed or audited. Local build and preview evidence is distinguished from live production checks below.

## Changes

- Added the supplied 25-article topic document at `src/data/blog-topics.json`. A reusable topic component validates the 25 slug mappings, 20 unique nonempty candidate labels per article, related article routes, and service destinations. It renders the nameless pill list plus visible links to the author profile, related guides, and the mapped service.
- Integrated the topic component into both article wrappers. Removed the initial `js` class that hid article reveal sections when JavaScript was disabled; the class is now added after mount.
- Updated prerendering to render each of the 25 real article components, route-specific metadata, shared stylesheet, topic pills, related links, and author attribution in initial HTML. Added seven service pages and an About page, all to the sitemap.
- Added Vercel rewrites for prerendered blog, archive, About, service, project and existing public routes. Kept `/all-blogs?page=2` mapped to its separate page-two snapshot.
- Added a build-time `project-snapshot.json` for the public project archive. WebGL initialization is skipped when unsupported or reduced motion is requested; renderer creation failures and context loss now stop the decoration without replacing the project grid.
- Corrected the identified corrupted punctuation in source text and project labels. Updated the homepage title and description, removing the generic year-based claim and meta keywords. Added source and verification guidance to the README.

## Route inventory

The final sitemap has **54 unique URLs**: 5 primary pages (home, projects, certificates, contact and About), 7 service pages, 25 articles, 3 blog/archive pages, and 14 project details. No existing article or project slug was renamed. New canonical paths are `/about` and `/services/{shopify-development,shopify-migration,shopify-theme-development,shopify-payment-integration,shopify-app-development,shopify-store-design,shopify-support}`. No redirects were needed for old URLs.

The sitemap uses `https://www.codenirmata.com`, contains no duplicate URLs, and uses project modification dates only where present in source data. No article publication date was invented. Robots remains public and points to the sitemap. The legacy `/all-blogs?page=2` URL permanently redirects to `/all-blogs/page/2`; page two has its own self-canonical URL and distinct article list.

## Verification

- `npm run build` — passed. TypeScript compilation, Vite production bundle, service worker build, and prerender completed. Output reported 14 project pages and 54 sitemap URLs.
- `npm run verify:seo` — passed. Verified 25 article HTML files, all 20 topic pills and related navigation per article, 7 services, About, 14 project records, 404 artifact, robots sitemap reference, Vercel rewrites, and 54 unique sitemap URLs.
- `npm test` — passed: 25 test files, 111 tests.
- `npm run lint` — passed.
- Chromium production-preview check with JavaScript disabled — passed for all 54 sitemap routes at 320px. Every route returned HTML with a title, main landmark and H1; no horizontal overflow was found.
- Chromium project check with WebGL/WebGL2 context creation blocked and reduced motion enabled — passed. The route retained all 14 project cards and did not show the route error boundary.
- HTTP preview checks for robots, sitemap, blog, service and project documents returned 200 with expected text/XML/HTML content types.

## Deployment and remaining checks

The Vite preview server does not execute Vercel rewrites or model its final 404 routing. Preview checks therefore used the generated directory routes with trailing slashes; the repository's `vercel.json` contains explicit rewrites for the canonical clean paths. Confirm clean-path responses, unknown-route 404 status, host normalization, headers, and asset delivery after deployment. Do not treat preview evidence as live-host verification.

The production build still reports a 704 kB Three.js chunk and third-party Zod annotation warnings. These did not fail the build. The preview also logs a 404 for Vercel Speed Insights' platform script, which is unavailable on the local preview host; no application route error occurred. Chromium was available; Firefox, WebKit and physical Safari/mobile devices were not tested. No field Core Web Vitals, authenticated Search Console data, indexing status, client metrics or project publication dates were inferred.

After deployment, the owner can run the planned Search Console audit against the live site. If a case study needs performance numbers, client permissions, attribution, or dates, supply verified source data before adding those claims.
