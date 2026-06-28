# Paryavaran Mitra Website

Production React/Vite website for Paryavaran Mitra, a Gujarat-based environmental NGO. The site includes public information pages, donation flow, publications, media, career/application forms, newsletter subscription, and an authenticated admin dashboard backed by Supabase.

## Current Status

- `npm run lint` passes with zero errors.
- `npm run build` passes with Vite production output.
- Public routes are code-split with `React.lazy` and `Suspense`.
- Razorpay checkout is loaded only on the donation page and talks to Supabase Edge Functions.
- Supabase Edge Functions handle order creation, payment verification, and newsletter subscription.
- Security headers, legal pages, SEO metadata, JSON-LD, sitemap, robots, 404, and an error boundary are in place.
- Real `.env` files and Supabase temp files are ignored and should not be committed.

## Tech Stack

- React 19
- Vite 7
- React Router
- Supabase client and Edge Functions
- Razorpay checkout
- GSAP for reveal/scroll animation
- `react-helmet-async` for per-page SEO
- GitHub Actions for lint/build/secret scanning

## Local Development

Use Node 20 or newer. The repo includes `.nvmrc` and `package.json` engines.

```bash
npm ci
npm run dev
```

Local environment values belong in `.env.local` or `.env`. Do not commit real environment files.

Required frontend variables:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_RAZORPAY_KEY_ID=
```

## Verification

Run both checks before handing changes over for deploy:

```bash
npm run lint
npm run build
```

## Deployment

The static frontend deploys to Vercel. Runtime secrets for Supabase Edge Functions must be configured in the Supabase dashboard, not in this repository.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the deployment checklist.

## Important Security Notes

The repository previously tracked real environment files and donor receipt PDFs. The working tree now ignores these files, but history still needs manual scrubbing after secrets are rotated.

Manual tasks that must be completed outside code:

- Rotate leaked Supabase service-role and Razorpay secret keys.
- Delete the old Resend key if it still exists.
- Scrub `.env`, `server/.env`, `receipts/`, and Supabase temp files from Git history.
- Run/admin-verify RLS hardening in Supabase.
- Configure analytics/error monitoring and SPF/DKIM/DMARC.

## Documentation

- [Production audit](docs/PM_Audit.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Implementation notes](docs/IMPLEMENTATION_NOTES.md)
- [Supabase notes](docs/SUPABASE_CONNECTION.md)
- [Changelog](CHANGELOG.md)
