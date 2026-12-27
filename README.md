# Deepak Sharma Portfolio

CodeNirmata is Deepak Sharma's portfolio for Shopify storefront development and full-stack web work. The site includes selected project pages, service information, and technical articles.

**Live website:** [https://www.codenirmata.com/](https://www.codenirmata.com/)

Built with React, TypeScript, Vite, and pnpm. Public page routes are prerendered during production builds.

## Requirements

- Node.js 20.19+ or 22.12+
- pnpm 10.20.0 (the version is pinned in `package.json`)

Enable Corepack if needed, then install the pinned package manager and dependencies:

```sh
corepack enable
corepack pnpm install --frozen-lockfile
```

## Development

```sh
pnpm dev
```

## Checks and production build

```sh
pnpm test
pnpm lint
pnpm build
pnpm verify:seo
```

Preview a production build locally with `pnpm preview`.

The production build prerenders the public portfolio, About, service and blog routes. It requires the public Supabase build credentials already used by the project. The build also writes `project-snapshot.json` into `dist` for the project archive's runtime fallback.

## Blog and service content

`src/data/blogs.json` is the public article inventory, and `src/data/blog-topics.json` is its companion taxonomy. Keep their article slugs aligned. Each topic entry holds 20 candidate labels; use only labels supported by the article when editing the reader-facing list, and keep related article slugs and service paths pointed at existing routes. The shared article wrappers render the topic list and related links. Add service copy and route data in `src/data/services.ts` so the prerenderer can include the page and sitemap entry. Use real author, date and project evidence from source records; do not invent missing publication dates or outcomes.

## Contact form email

The contact form posts to the Vercel Function at `/api/contact`. Configure these server-side Vercel environment variables for Preview and Production:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL` (a sender address verified in Resend)
- `CONTACT_TO_EMAIL`
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (recommended shared rate limiting)

The function uses a small in-memory rate limit for local development. Configure Upstash Redis in Vercel to share the five requests per IP per hour limit across serverless instances. Never use `VITE_` prefixes for these values.
