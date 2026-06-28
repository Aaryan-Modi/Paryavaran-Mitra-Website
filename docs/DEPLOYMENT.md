# Deployment Guide

This project deploys as a Vite static frontend, with payment/newsletter/server-side operations handled by Supabase Edge Functions.

## Pre-Deploy Verification

Run locally before deployment:

```bash
npm ci
npm run lint
npm run build
```

Both `npm run lint` and `npm run build` currently pass.

## Vercel Frontend Variables

Set these in Vercel Project Settings -> Environment Variables:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_RAZORPAY_KEY_ID=
```

Do not store service-role keys or Razorpay secrets in Vercel frontend variables.

## Supabase Edge Function Secrets

Set these in Supabase Edge Functions -> Secrets:

```bash
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

The donation flow uses:

- `create-razorpay-order`
- `verify-razorpay-payment`

The newsletter flow uses:

- `subscribe-newsletter`

## Required Manual Checks

- Rotate leaked Supabase service-role and Razorpay secret keys before production use.
- Delete the old Resend API key if it still exists.
- Run `supabase/migrations/007_admin_rls_hardening.sql` in the Supabase SQL Editor and verify policies.
- Deploy/redeploy the two Razorpay Edge Functions after secret updates.
- Confirm Razorpay live/test mode matches `VITE_RAZORPAY_KEY_ID`.
- Configure SPF, DKIM, and DMARC for the sending domain.
- Configure analytics and error monitoring if desired.
- Run Lighthouse on home, donate, publications, and application pages.

## Routing and Headers

`vercel.json` includes:

- SPA rewrite to `index.html`
- passthrough rewrites for `robots.txt` and `sitemap.xml`
- HSTS, CSP, frame, content-type, referrer, and permissions headers

## Post-Deploy Smoke Test

- Open `/`, `/about`, `/publications`, `/donate`, `/contribute/internships`, and `/admin/login`.
- Confirm unknown routes show the custom 404 page.
- Submit a newsletter test email.
- Create a low-value Razorpay test payment in test mode.
- Confirm a paid donation updates the `payments` row only after signature verification.
- Submit a test application and confirm the `applications` row is created.
