# Changelog

## 2026-06-28

### Fixed

- Cleared all ESLint errors reported by deployment CI.
- Refactored React effect state updates flagged by the React hooks lint rules.
- Removed unused imports, variables, stale lint comments, and dead QR modal code.
- Fixed the donation page to call Supabase Edge Functions instead of deleted localhost Express endpoints.
- Fixed lazy Razorpay loading so checkout is loaded before opening the payment modal.
- Added Razorpay HMAC signature verification in the payment verification Edge Function.
- Corrected `robots.txt` sitemap URL to `https://paryavaranmitra.in/sitemap.xml`.
- Replaced a broken zero-byte favicon reference with the existing logo PNG.

### Changed

- Removed `.env` and `supabase/.temp/*` from Git tracking while keeping local files untouched.
- Removed unused Vite/React template assets.
- Updated project, deployment, and implementation documentation.

### Verified

- `npm run lint`
- `npm run build`

## 2026-06-27 to 2026-06-28

### Production Readiness Work

- Added/verified security headers, error boundary, custom 404 route, legal pages, sitemap, robots, favicon/metadata defaults, JSON-LD, route-level code splitting, lazy Razorpay loading, Node version pinning, CI, and license.
- Removed dead Express server architecture and donor receipt PDFs from the working tree.
- Added Supabase RLS hardening migration for admin-sensitive tables.
