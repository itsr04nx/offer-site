# The $0 Firm: Offer Site

Public landing page for Rohan's zero-licence internal platform offer.
Live at https://offer.rohan.run.place

Astro + TypeScript static site. Components in `src/components/`,
layout in `src/layouts/Layout.astro`, global styles in
`src/styles/global.css`, page script in `src/scripts/main.js`.
Sentry browser SDK is initialised in the layout (traces off, no PII).

## Develop
`npm ci`, `npm run dev`, `npm run lint`, `npm test`.

## Deploy
Cloudflare Pages project `firm-offer` from GitHub `itsr04nx/offer-site`
main. Build command `npm run build`, output directory `dist`.
GitHub Actions CI runs lint, typecheck, build, content tests and a
secret scan on push and pull request.
Rollback: revert the commit on main and push; Pages redeploys.
Previous single-file version is commit e25c0a3.

## Rules
- No em dashes anywhere on the site.
- No terminal-style status sections.
- Pricing and claims must match the real Firm. No invented testimonials.
- Clients bring their own AI keys. Never promise resold free tokens.
- Refactors must look exactly the same. No redesign.
