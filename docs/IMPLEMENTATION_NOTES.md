# Implementation Notes

## SEO

- Static defaults live in `index.html` for crawlers and link preview clients that do not execute JavaScript.
- Per-page titles, descriptions, canonical URLs, Open Graph, Twitter tags, breadcrumbs, and FAQ schema are handled by `src/components/SEO/SEO.jsx`.
- Organization/WebSite/LocalBusiness JSON-LD is emitted by `src/components/SEO/OrgSchema.jsx`.
- `public/robots.txt` and `public/sitemap.xml` are served as static files.

## Security

- Security headers are configured in `vercel.json`.
- Admin UI is guarded client-side by `AdminGuard`, but real authorization must be enforced by Supabase RLS.
- `supabase/migrations/007_admin_rls_hardening.sql` contains the admin RLS hardening migration and must be applied manually.
- Real environment files are ignored. `.env` and `supabase/.temp/*` have been removed from Git tracking in this working tree.

## Razorpay

- The donation page loads `https://checkout.razorpay.com/v1/checkout.js` lazily only when a donor submits the form.
- Order creation calls `${VITE_SUPABASE_URL}/functions/v1/create-razorpay-order`.
- Payment verification calls `${VITE_SUPABASE_URL}/functions/v1/verify-razorpay-payment`.
- The verification function validates `razorpay_order_id|razorpay_payment_id` with `RAZORPAY_KEY_SECRET` before updating `payments`.

## Supabase

- Public content and admin data are accessed via `src/lib/supabase.js`.
- Career pages use `useOpenings` and `submitApplication` in `src/lib/useOpenings.js`.
- Media management uses the `media` table and Supabase storage paths from the admin UI.
- Publications currently support Google Drive PDF links and generated preview candidates.

## Newsletter

- Footer subscriptions call the `subscribe-newsletter` Edge Function with the anon key.
- The UI shows a pending confirmation state after the function accepts the email.
- Sender-domain DNS verification remains an external task.

## Admin Dashboard

- Admin pages cover dashboard stats, publications, openings, applications, payments, content, projects, and media.
- Dashboard counts are read from Supabase tables when Supabase is configured.
- If Supabase env vars are missing, admin access falls back to unauthenticated navigation rather than throwing.

## Performance

- Route components are loaded with `React.lazy`.
- Vite `manualChunks` splits React/router, GSAP, Supabase, icons, and helmet.
- Razorpay is no longer a blocking script in `index.html`.
- Below-fold images use lazy loading where implemented; large static images still need WebP/AVIF conversion.

## Error Handling and Routing

- `ErrorBoundary` wraps the app in `src/main.jsx`.
- `NotFound` is registered as a catch-all route.
- `ScrollToTop` restores route-change scroll behavior.

## Legal Pages

- Privacy Policy, Terms & Conditions, and Refund Policy are published and linked in the footer.

## CI/CD

- `.github/workflows/ci.yml` runs install, lint, build, bundle-size check, and secret scanning.
- Deployment should use `npm ci` for reproducible installs.
