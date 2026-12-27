# Phase 4 authority and AI discoverability plan

**Research date:** 2026-12-28 (IST)
**Site:** https://www.codenirmata.com/
**Checkout reviewed:** `codex/seo-production-deploy` at `a6241176ca9b410d8e41f4ac82fa7326ac68dbb3`
**Scope:** local repository review and planning. No external accounts, hosting, DNS, outreach, third-party repositories, or deployment were changed.

## Current repository baseline

| Area | Finding |
|---|---|
| Git | The local branch is `codex/seo-production-deploy`, tracking `origin/main` at the reported Phase 3 commit. It was clean before this Phase 4 work. |
| Route/content source | `src/data/blogs.json` has 25 articles. `src/data/blog-topics.json` has seven top-level sections, including an `articles` object with article-keyed entries. The verifier requires a topic entry for every article. `src/data/services.ts` is the service source. Project data and prerender code remain unchanged. |
| SEO and identity | `src/lib/seo-data.ts` defines the canonical origin, Person, Organization, WebSite and `sameAs`. Person `sameAs` now contains the corroborated GitHub `/daphimo` profile only. The contact UI retains its existing LinkedIn link pending owner verification. |
| Robots | `public/robots.txt` allows all user agents and names `https://www.codenirmata.com/sitemap.xml`. This is the repository source; CDN behavior and production fetch behavior were not independently verified here. |
| Hosting and sitemap | `vercel.json`, sitemap routing and service worker files were not changed. The generated sitemap is a build artifact, not `public/sitemap.xml`; route count and SEO checks will be reported from the completed build. The owner-reported production baseline is 54 URLs. |
| Taxonomy | The existing 25 article mappings are retained. No labels or routes were edited. Review repetitive or weak topic labels later as editorial suggestions only. |

## Evidence register

Observed on 2026-12-28 unless otherwise stated. Public page content can be edited by its owner and should be rechecked before any action.

| Source | Observed | Confidence and limitation | Next action |
|---|---|---|---|
| [GitHub profile](https://github.com/daphimo) | Public profile identifies Deepak Sharma and links to `main--deepak-sharma.netlify.app`. | Directly readable. This confirms a stale public website link, not authorization to edit the profile or old host. | Owner updates the profile Website field to `https://www.codenirmata.com/`, if the profile is theirs; review bio and pinned repositories for accuracy. |
| [Current GitHub repository](https://github.com/daphimo/Deepak-Sharma) | Public repo belongs to `daphimo`; About website is CodeNirmata. | Directly readable. Its repository link already points to the current website. | Local README now also displays a canonical website link. Confirm the rendered README after the owner’s normal repository update process. |
| [Legacy Netlify root](https://main--deepak-sharma.netlify.app/) | The audit brief reported it as accessible and containing portfolio content. A direct request during this review did not return a usable response through the available fetch path. | Current availability, page inventory, ownership and redirect behavior are unverified in this review. No routes were inferred from inaccessible content. | Owner confirms control and exports/crawls old routes before deciding whether to preserve, redirect, archive or return 404/410. |
| [Himalayas profile](https://himalayas.app/@deepaksharma34) | Public page identifies Deepak Sharma, links to CodeNirmata, and exposes GitHub `/daphimo` and LinkedIn `/daphimo`. It also lists career, availability and location details. | Directly readable, but self-published profile data is not independent verification and may be stale. Its LinkedIn URL differs from the website’s current LinkedIn URL. | Owner confirms employment, availability, location and profile links; update profile information personally if needed. Do not copy claims into the site without confirmation. |
| [OutreachPilot Shopify expert directory](https://outreachpilot.in/directory/tech/shopify-expert) | A CodeNirmata listing links to the current site and describes full-stack and ecommerce work. | Directory listing directly readable; company profile details and permissions were not verified. The company-detail page was not accessible to the review tool. | Owner checks public description, contact and location details; request correction or removal through the platform if inaccurate or unnecessarily exposed. |
| Website LinkedIn references | Site source uses `linkedin.com/in/deepak-sharma-97954a211`; Himalayas links `linkedin.com/in/daphimo`. | Direct LinkedIn pages were not accessible. The mismatch means neither URL was substituted for the other or newly asserted as canonical. | Owner confirms the exact owned profile URL and then align visible contact links and `Person.sameAs`. Until then, treat LinkedIn identity as unresolved. |
| Search Console baseline | The supplied audit reports 3 external links, 2 linking domains, 7 clicks, 44 impressions and 7 indexed URLs from an earlier pre-Phase-3 snapshot. | Historical owner-supplied numbers only, not current. Google states its Links report is a sample and omits some links; it does not specify `nofollow` status. | Owner exports fresh Search Console data with property and date range before making current performance claims. |
| Search/rank/link metrics | No current backlink index export, rank report, or analytics evidence was supplied. | Unknown. Public search sampling does not establish total links, DR/DA, traffic, ranking or causation. | Do not publish or repeat numeric authority/rank claims without dated source evidence. |

### Identity handling

The repository and public GitHub profile connect the `daphimo` account to the Deepak Sharma name. GitHub `/daphimo` is therefore the one currently corroborated `sameAs` profile in local source and public evidence; it is also linked from the visible About page. The LinkedIn link is inconsistent between the website and Himalayas, and LinkedIn itself could not be opened for verification. The unverified LinkedIn value was removed from Person `sameAs`; the pre-existing contact link remains pending owner confirmation. Keep Deepak Sharma (individual), CodeNirmata (portfolio/brand), and Rootsyntax Technologies (a distinct employer/business named by external profiles) separate. Do not imply Shopify Partner status or transfer another organization’s status.

## Owner actions for external profiles

These are instructions only; no account settings were changed.

1. **GitHub:** if `daphimo` is the owner’s profile, replace the Website field value `main--deepak-sharma.netlify.app` with `https://www.codenirmata.com/`. Review bio and pinned repositories. GitHub recommends a concise bio, personal website link and selected repositories in its [profile guidance](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume).
2. **LinkedIn:** confirm which profile URL is owned. Then review Contact info and Featured links, and align the website’s visible link and `sameAs`. Verify career dates and employer wording before repeating them on CodeNirmata.
3. **Himalayas:** confirm current job-seeking status, location, experience and listed links. The public profile says “Looking for a job”; it may not reflect current preferences.
4. **OutreachPilot:** confirm CodeNirmata listing details, including location, description and public contact information. Use the service’s own correction or removal route if required.
5. **Shopify Partner Directory:** only check eligibility in the actual Partner/Dev Dashboard for the legitimately applicable organization. Current [official eligibility documentation](https://help.shopify.com/en/partners/grow-your-business/partner-directory/join) lists either qualifying Partner Program tier or collaborator criteria: account at least one year old, work with 10+ active merchants for at least six months each, and good standing. Eligibility and listing are not assumed here.
6. **Other marketplaces:** create or update a profile only if the owner wants work from that marketplace and can provide genuine examples, scope and pricing. Do not add claims, screenshots or testimonials without permission and evidence.

## Legacy URL and redirect plan

No current-domain redirects were added. The old host is not confirmed as owned or controlled, and a complete route inventory was unavailable. The root URL is the only candidate legacy URL observed.

| Legacy source | Candidate destination | Decision |
|---|---|---|
| `https://main--deepak-sharma.netlify.app/` | `https://www.codenirmata.com/` | **Owner approval and host-control confirmation required.** If the root is an old homepage, a permanent redirect to the new homepage may be suitable after confirming content continuity. |
| Any discovered old project/service/article path | The most relevant existing canonical route, if equivalent content exists | **No mapping guessed.** Inventory actual old paths and compare content first. Use a matching route only when it is a genuine successor. |
| Old path with no equivalent | 404/410 or an approved archive | Do not redirect unrelated pages to the homepage. Owner decides whether archival value or removal is appropriate. |

If the owner approves and controls the old host, use host-side server redirects, map one old URL to one relevant current URL, and verify 301/308 to final 200, no loop, no unnecessary chain and no regression on the current domain. Netlify documents [redirect status and rule behavior](https://docs.netlify.com/manage/routing/redirects/redirect-options/); Google explains [redirects in Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects). These references do not establish control of this Netlify site.

## Resource briefs (plans only; implementation/publication awaits approval)

Keep the existing 54-route sitemap. Add useful artifacts to existing guides only after owner approval, original-code review, testing and editorial review. Use synthetic inputs and no client code or data.

### P0: accessible Shopify Liquid section reference

- **Existing destinations:** `/blogs/shopify-custom-theme-development` and `/blogs/shopify-themes-dawn-design-mobile-ux-guide`; related service `/services/shopify-theme-development`.
- **Deliverable proposal:** one original merchant-editable Liquid section with schema settings, responsive behavior, keyboard-accessible controls, reduced-motion behavior and clear empty/error states. Include a synthetic example, setup steps, supported assumptions and license.
- **Evidence/QA before publication:** run Theme Check; test in an authorized development store if available; check keyboard navigation, reduced motion, narrow layouts and theme editor settings. State the tested Shopify/theme versions and date. Do not claim a real merchant outcome.
- **Promotion:** add descriptive links from the existing articles and service only after tests and editorial approval. No new public route by default.

### P0: migration redirect mapping and QA template/CLI

- **Existing destination:** `/blogs/woocommerce-to-shopify-migration`; related service `/services/shopify-migration`.
- **Deliverable proposal:** synthetic CSV columns for source URL, expected destination, observed status, final destination and QA result; optional local Node/TypeScript CLI that validates an explicitly supplied allowlist.
- **Safety and QA:** local input by default, no secrets, no broad crawling or untrusted server fetching; strict host allowlist, timeout, redirect-count bound and clear handling of 301/308, 200, 404, loops and chains. Test malformed CSV, duplicate paths, external hosts, timeout, loops and expected mapping outcomes. Never describe a sample as a client migration result.
- **Promotion:** link from the existing guide/service after tests and review. Keep artifacts out of the production bundle unless separately approved.

### Later candidate topics

- **P1 app build-vs-buy guide:** compare scope, platform capabilities, maintenance and eligibility without implying custom extensions are always available.
- **P1 payment feasibility guide:** reflect current Shopify rules and date reviewed; separate supported gateway setup, manual methods and permitted customization from a new payment processing extension.
- **P2 React prerender/accessibility case study:** document only repository-verifiable implementation and reproducible checks; obtain permission for any third-party/client material.

## Crawling, robots and measurement

The checked-in robots file currently allows all user agents and advertises the sitemap. This does not prove production/CDN access. No `robots.txt`, sitemap, Vercel rewrite, service worker or caching change is proposed without a reproducible issue and owner approval.

[OpenAI’s crawler documentation](https://developers.openai.com/api/docs/bots) says `OAI-SearchBot` and `GPTBot` are independent controls: search visibility and training preferences can differ. The current wildcard allow rule does not explicitly block either in the repository file, but CDN/firewall behavior and actual requests were not checked. Owner decides whether training access is desired; allowing a crawler does not guarantee citation. Do not spoof a crawler user agent as proof of a real crawl.

Google’s [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) points site owners to existing SEO and content quality practices. No `llms.txt` or special AI markup is proposed as a ranking shortcut. No analytics provider was added. Inventory and use an existing privacy-conscious analytics setup only if the owner confirms one is active; never send form message or contact details in analytics events.

For a future dated check, owner should capture Search Console property, date range, indexed/excluded priority URLs, 28-day and 3-month performance, top linking sites and pages, manual actions and relevant crawl data. Record links with source URL, target, date, placement, ownership/permission and observed link attributes. Do not infer follow status when it was not inspected. Keep the older figures in this document labelled historical.

## Outreach tracker template

No outreach was sent. Use one row per individually researched opportunity, and stop when the publisher or person declines.

| Candidate/source URL | Why it is relevant | Existing relationship/permission | Proposed useful resource | Target URL | Policy checked/date | Contact date/status | Publisher-chosen link/result | Follow-up/stop note |
|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |

Do not buy links, request exact-match anchors, offer a service discount in exchange for link equity, scrape contacts or automate comments. Client credits and testimonials require truthful scope and explicit permission. Editorial posts must follow each publisher’s current rules; where a publication requires human-authored work, the owner must write and submit it.

## Evidence needed before public claims

- Client case studies, screenshots, logos, testimonials and named project credits: owner supplies permission and source records; identify Deepak’s actual contribution and avoid confidential information.
- Outcomes, performance improvements, revenue, conversion lifts and timelines: dated before/after measurement and methodology, plus permission to publish.
- Pricing, turnaround times and support commitments: owner-approved current offer details.
- Shopify Partner, Plus, certification, affiliation or eligibility claims: current account/profile evidence for the correct legal organization; do not borrow employer status.
- Personal identity and employment history: owner verifies LinkedIn URL, dates, current role, availability and how CodeNirmata relates to any employer.
- Backlink, ranking, traffic and indexation claims: current dated exports from appropriate tools. Search Console’s [Links report is not comprehensive](https://support.google.com/webmasters/answer/9049606).

## Review and rollback

Changes in this phase are local: the README introduction/site link, this plan, one Person `sameAs` correction and a visible GitHub link on About. No route, taxonomy, Vercel configuration, robots rule or service worker was edited. To discard these uncommitted changes, restore `README.md`, `src/lib/seo-data.ts` and `src/pages/about-page.tsx`, and remove `docs/phase4-authority-plan.md`; do so only if the owner asks. No commit, push or deployment was performed.
