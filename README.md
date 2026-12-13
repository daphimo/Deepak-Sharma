# Deepak Sharma Portfolio

Personal portfolio built with React, TypeScript, Vite, and pnpm.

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
```

Preview a production build locally with `pnpm preview`.

## Contact form email

The contact form posts to the Vercel Function at `/api/contact`. Configure these server-side Vercel environment variables for Preview and Production:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL` (a sender address verified in Resend)
- `CONTACT_TO_EMAIL`
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (recommended shared rate limiting)

The function uses a small in-memory rate limit for local development. Configure Upstash Redis in Vercel to share the five requests per IP per hour limit across serverless instances. Never use `VITE_` prefixes for these values.
