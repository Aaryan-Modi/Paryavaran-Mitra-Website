# Audit fixes — December 2026

Branch: `fix/audit-2026-12`. Build and lint pass. Checked in a headless browser
against `vite preview`.

## How to deploy (in this order)

1. **Database:** run `supabase/migrations/008_audit_fixes.sql` in the Supabase SQL editor.
2. **Edge Functions:** redeploy `create-razorpay-order`, `verify-razorpay-payment`
   and `subscribe-newsletter`.
3. **Site:** `npm run build`, then upload `dist/` *including* `dist/.htaccess`.
4. **Brevo dashboard:** Security → Authorised IPs → turn off IP blocking for API keys.
   Without this the newsletter still fails (the error is just no longer shown).
5. **Google Search Console:** add `https://paryavaranmitra.org.in`, submit
   `/sitemap.xml`.
6. After a week with no CSP warnings in the browser console (and one test
   donation), change `Content-Security-Policy-Report-Only` to
   `Content-Security-Policy` in `public/.htaccess`.

## What was fixed

| Problem | Fix | Files |
|---|---|---|
| Every page told Google the site is `paryavaranmitra.in` (CEE's site) | All canonical, OG, schema, sitemap, robots and privacy-policy references now use `paryavaranmitra.org.in` | `index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/components/SEO/OrgSchema.jsx`, `src/pages/PrivacyPolicy.jsx` |
| Two `<title>`, description, canonical and OG sets on every page | Static tags in `index.html` are kept for non-JS crawlers and removed on app start; react-helmet-async supplies the per-page set | `index.html`, `src/main.jsx` |
| Successful donors were told "Payment verification failed" | `event.currentTarget` was null in the Razorpay callback, so `reset()` threw and the catch overwrote the success message. Form captured before `await` | `src/pages/Donate.jsx` |
| Donation marked failed to the donor if the DB update failed after a valid signature | Signature success now returns success; DB error is logged for staff | `supabase/functions/verify-razorpay-payment/index.ts` |
| No donor ID for tax receipts; address saved as "message" | Opt-in "I want a tax-deduction (80G) receipt": requires email, address, ID type (PAN/Aadhaar/Passport/DL/Voter ID) and number; stored in own columns; validated server-side | `src/pages/Donate.jsx`, `supabase/functions/create-razorpay-order/index.ts`, migration 008 |
| Amounts under Rs. 100 rejected with a vague message; FAQ said "all amounts accepted" and promised a UPI QR | Clear minimum message; FAQ and security line describe what actually happens (UPI/cards/net banking via Razorpay) | `src/pages/Donate.jsx` |
| Payment amount could be fractional paise; server errors leaked to browser | `Math.round` to paise, amount validated (>= 100), generic error messages | `create-razorpay-order` |
| Anyone could insert fake payment rows with the public key | Public INSERT policy on `payments` dropped (only Edge Functions write, via service role) | migration 008 |
| CV uploads lost: `resumes` bucket never created, failure swallowed, form said "saved" | Private bucket + policies created; size/type checked; application not submitted unless the CV uploads; clear message; admin opens CVs via 10-minute signed URL | migration 008, `src/lib/useOpenings.js`, `src/pages/{FullTime,PartTime,Internship}.jsx`, `src/admin/pages/AdminApplications.jsx` |
| Application forms threw after submit (`event.currentTarget.reset()`) | Form captured before `await` | same pages |
| Newsletter showed Brevo's internal error (IP address + admin link) | Friendly message in the footer; Edge Function never forwards provider errors | `src/components/Footer/Footer.jsx`, `supabase/functions/subscribe-newsletter/index.ts` |
| `/newsletter-confirmed` claimed "successfully verified" to anyone | Conditional wording, `noindex` | `src/pages/NewsletterConfirmed.jsx` |
| Media viewer counter stuck at "1 / 12" | Shows the photo's own number; focus moves into the viewer, Tab stays inside, focus returns on close | `src/pages/Media.jsx` |
| Developer/migration notes visible to the public | Removed from Team, Thrust Areas and Media | `src/pages/about/Team.jsx`, `src/pages/about/ThrustAreas.jsx`, `src/pages/Media.jsx` |
| 54 broken WordPress images (+ hero backgrounds on About, Projects, Internship) | Mapped to the same-numbered local photos in `/public/gallery`; LOCAL to GLOBAL coordinator photos (also deleted from WordPress) fall back to initials | `ThrustAreas.jsx`, `About.jsx`, `Projects.jsx`, `Internship.jsx`, `src/data/projects.js` |
| Broken Unsplash image on Projects; stock Unsplash hero photos on 5 pages | Broken project image cleared (migration 008); heroes use the NGO's own gallery photos | `Contribute.jsx`, `Donate.jsx`, `FullTime.jsx`, `PartTime.jsx`, `Publications.jsx` |
| Unverified job benefits in the Full-time hero | Removed (re-add only confirmed benefits) | `src/pages/FullTime.jsx` |
| Copyright "1997-2025" | Uses the current year | `Footer.jsx` |
| "25+ years" and counters showing "0+" before animating | Years = current year − 1997; counters render real values first, animate only as enhancement, skip with reduced motion | `src/components/ImpactNumbers/ImpactNumbers.jsx` |
| Team: placeholder "Contributors" section, two H1s, uploaded photos always hidden, "Download PDF" only printed | Section shown only when real people exist; print heading is no longer an H1; photos shown when uploaded; button reads "Print / Save as PDF" | `src/pages/about/Team.jsx` |
| Admin cleared publication covers on every edit | `cover_url` only set on insert | `src/admin/pages/AdminPublications.jsx` |
| "No description available." shown publicly | Hidden when empty | `src/pages/Publications.jsx` |
| Unknown URLs returned 200; no security headers on the live server (headers were only in `vercel.json`) | `.htaccess`: known routes → 200, everything else real 404 with the React 404 page; HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, CSP (report-only) | `public/.htaccess` |
| Form labels not linked to inputs; no `<main>` on career/legal pages; unnamed carousel/modal buttons; mobile menu not closable with Escape and focus escaped it | `htmlFor`/`id` on every field; `<main>` landmarks; `aria-label`s; Escape + focus trap + `inert` drawer | career pages, legal pages, `Contribute.jsx`, `src/components/Navbar/Navbar.jsx` |
| LinkedIn link had `?viewAsMember=true` | Clean URL (code default + migration 008 for the DB value) | `Footer.jsx`, migration 008 |
| Gujarati quote not marked as Gujarati | `lang="gu"` | `Footer.jsx` |
| Hero filmstrip loaded all images up front | First 4 eager, rest lazy | `src/components/Hero/Hero.jsx` |

## Still needs the NGO (not changed in code)

- **Registration numbers:** footer PAN `AACTP8594L` and 80G `80G(5)389/PM/2016-17/587`
  vs DB `80g` = `AACTP2344LF20214` (a 2021-style URN whose PAN part differs).
  Confirm with the CA, then fix `site_content` and delete the unused legacy keys.
- **"Societies Registration Act, 1860"** in the footer vs an `E/…/Ahmedabad`
  number (that format is usually a Public Trust registration). Confirm.
- **80G wording:** from 1 April 2026 the deduction is section 133 of the
  Income-tax Act, 2025. CA to confirm receipt/FAQ wording.
- **Aadhaar storage:** the form accepts Aadhaar because the donor statement
  does; check with the CA whether to store it masked.
- **"UNEP and UNFCCC"** (About, Work) vs "UNFCCC" (footer): which is correct?
- **Contribute page "50+ institutions / 5,000+ catalysts"**: source and period.
- **Part-time hero "Hybrid / Remote"**: confirm it is offered.
- **Email:** Yahoo address is still the public contact until a domain mailbox exists.
- **Content:** magazine issues after Nov–Dec 2024, hearing data after 2017-18,
  real photo captions, coordinator photos.
- **Database drift:** the live `payments` table had columns no migration created;
  008 adds them with `IF NOT EXISTS`. Export the live schema once and commit it.
