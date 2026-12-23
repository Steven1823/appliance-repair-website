# Appliance Repair Website

Applicare website built with Next.js.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Paystack API (deposits)
- WhatsApp enquiry handoff

## 1. Clone the Project

Use HTTPS:

```bash
git clone https://github.com/Obimbo07/appliance-repair-website.git
cd appliance-repair-website
```

Or use SSH:

```bash
git clone git@github.com:Obimbo07/appliance-repair-website.git
cd appliance-repair-website
```

## 2. Install Dependencies

Use Node.js `22.23.4` (pinned in `.node-version` and `.nvmrc`) and pnpm `10.17.1` (pinned in `package.json`).

This repo uses pnpm and commits `pnpm-lock.yaml`; install dependencies with pnpm only.

```bash
pnpm install --frozen-lockfile
```

## 3. Configure Payments

Website enquiries and technician applications are sent through Resend to the configured inbox. Contact form visitors receive a confirmation email; technician applicants can also use WhatsApp to share ID and certificate photos. No database is required.

For local development, set your own values in `.dev.vars` or `.env.local` and keep those files out of source control. For Cloudflare Pages, configure the following variables and secrets in the Pages project:

```env
PAYSTACK_SECRET_KEY=
PAYSTACK_CALLBACK_URL=
NEXT_PUBLIC_SITE_URL=https://applicare.co.ke
SITE_URL=https://applicare.co.ke
ALLOWED_ORIGINS=
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
RESEND_API_KEY=
RESEND_FROM_EMAIL=Applicare <noreply@your-verified-domain.co.ke>
RESEND_TO_EMAIL=information@applicare.co.ke
```

Set `PAYSTACK_SECRET_KEY` as a Cloudflare Pages secret. Set `PAYSTACK_CALLBACK_URL`, `SITE_URL`, and `ALLOWED_ORIGINS` as Pages variables. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` as build variables because Next.js embeds these public metadata values at build time. Do not put secrets in build variables.

The email address entered during booking is passed to Paystack because it is required to initialize checkout. Careers and equipment-hire links that open the visitor's email application (`mailto:`) remain direct client-side links.

Paystack still requires `PAYSTACK_SECRET_KEY`. If `PAYSTACK_CALLBACK_URL` is unset, the app uses the current site origin.

## 4. Run the Project Locally

```bash
pnpm dev
```

Open:

`http://localhost:3000`

## 5. Build and preview

```bash
pnpm build
pnpm start
```

For the Cloudflare Pages Edge runtime:

```bash
pnpm preview
```

This repository is configured for Cloudflare Pages with `@cloudflare/next-on-pages`. Configure the Cloudflare Pages project with production branch `main`, build command `pnpm cf:build`, and output directory `.vercel/output/static`. Use the repository's installed adapter through pnpm rather than `npx @cloudflare/next-on-pages@1`; the latter causes Cloudflare to report npm as the detected package manager even though this project uses pnpm.

The site does not use D1. Remove any `EMAIL_OUTBOX` D1 binding from the Cloudflare Pages project settings; the Wrangler config intentionally declares no D1 databases. ISR is disabled; the home, services, blog and known service detail pages are generated at build time.

`pnpm cf:build` runs the Pages adapter, `pnpm cf:deploy` deploys the generated output, and `pnpm preview` runs it locally. Node.js runtime routes are not supported by this adapter, so server routes explicitly use the Edge Runtime.

After pushing changes, confirm the Cloudflare deployment is building the latest commit on `main`. Retrying an older failed deployment rebuilds that old commit instead.

The existing OpenNext dependency remains in `package.json`, but this Pages build uses `@cloudflare/next-on-pages`.

## 6. Lint

```bash
pnpm lint
```

## Available Scripts

- `pnpm dev` - start development server
- `pnpm build` - create production build
- `pnpm cf:build` - build the Cloudflare Pages output
- `pnpm cf:deploy` - deploy the generated output to Cloudflare Pages
- `pnpm deploy` - build and deploy the Cloudflare Pages project
- `pnpm start` - run production server
- `pnpm lint` - run ESLint

## Paystack Endpoints

- `POST /api/paystack/initialize`
- `GET /api/paystack/verify?reference=...`
- `GET /api/paystack/callback?reference=...`

After callback verification, users are redirected to:

- `GET /payment-status`

## Project Structure (High Level)

- `app/` - routes and API handlers
- `components/` - reusable UI sections
- `lib/` - shared data and backend utilities
- `public/` - static assets

## Deploy

This application is configured for Cloudflare Pages using the Edge Runtime. Configure the Pages variables and secret above for Paystack payments. Enquiry and application forms hand off to WhatsApp.
