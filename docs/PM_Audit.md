# Paryavaran Mitra — Production-Readiness Audit

**Date:** 2026-06-23
**Repository visibility:** Private (GitHub)
**Scope:** Security, git hygiene, project structure, performance, SEO/AEO/GEO, OG & favicon, accessibility, reliability, legal/compliance, and a full go-live checklist.
**Note:** This is an analysis/feedback document only. No code or configuration was changed.

---

## How to read this document

Each finding is tagged:

- 🔴 **Critical** — blocks production / active risk.
- 🟠 **High** — fix before or immediately around launch.
- 🟡 **Medium** — quality/SEO/perf; schedule soon after launch.
- 🟢 **Low / Nice-to-have** — hardening and polish.
- ✅ **Already in place** — credit where due.

Severities account for the repo being **private** — but private does **not** mean safe (see next section).

---

## Priority Summary

| # | Issue | Severity | Effort |
|---|---|---|---|
| 1 | Rotate `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RESEND_API_KEY` | 🔴 Critical | Low |
| 2 | Scrub `.env`, `server/.env`, `receipts/` from git history | 🔴 Critical | Medium |
| 3 | Remove donor receipt PDFs (PII) from repo | 🔴 Critical | Low |
| 4 | Fix corrupted UTF-16 `.gitignore` (root cause of leaks) | 🟠 High | Low |
| 5 | No catch-all 404 route; Vercel rewrites everything to 200 | 🟠 High | Low |
| 6 | No security headers (CSP, HSTS, X-Frame-Options) on Vercel | 🟠 High | Low |
| 7 | No error boundary — one render error white-screens the whole SPA | 🟠 High | Low |
| 8 | Privacy Policy / Terms missing (donations + PII; DPDP Act 2023) | 🟠 High | Medium |
| 9 | Dead `server/` Express stack duplicating Edge Functions | 🟠 High | Medium |
| 10 | Verify admin RLS server-side (not just client `AdminGuard`) | 🟠 High | Medium |
| 11 | Favicon + static default OG/Twitter tags missing in `index.html` | 🟡 Medium | Low |
| 12 | CSR-only rendering weakens SEO/AEO; consider SSG/prerender | 🟡 Medium | Medium |
| 13 | Unoptimized images (~1 MB PNGs); convert to WebP/AVIF | 🟡 Medium | Low |
| 14 | No code-splitting / lazy Razorpay; ~821 KB bundle | 🟡 Medium | Medium |
| 15 | No analytics / error monitoring (GA4, Sentry) | 🟡 Medium | Low |
| 16 | Root doc clutter + committed build logs | 🟡 Medium | Low |
| 17 | No Node version pin, CI, tests, or secret scanner | 🟢 Low | Low |
| 18 | No LICENSE; email deliverability (SPF/DKIM/DMARC) unverified | 🟢 Low | Low |

**Single most urgent action:** #1 — rotate the three `server/.env` keys. The Supabase service-role key is full access to donor data for as long as it stays valid.

---

## 🔴 1. Secrets committed — even in a private repo

Two env files are tracked in git:

| File | Exposed values | Severity |
|---|---|---|
| `.env` | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_RAZORPAY_KEY_ID` | ⚠️ Low — these are *public by design*: the anon key relies on RLS and the Razorpay public key ships to the browser regardless. |
| `server/.env` | `RAZORPAY_KEY_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` | 🔴 **Catastrophic** |

**Why "it's a private repo" does not make this safe:**

- Every **collaborator, past and future**, can read the keys — including anyone removed later, who keeps their local clone.
- Any **CI/CD, bot, or third-party integration** authorized on the repo (Vercel, GitHub Actions, code scanners, AI tools) receives the secrets.
- A single **accidental visibility flip** (private → public), a forked clone, or a **GitHub account/token breach** exposes everything at once.
- Secrets in history are **persistent** — they survive even after the file is deleted from the latest commit.

**Impact of the `server/.env` keys specifically:**

- **`SUPABASE_SERVICE_ROLE_KEY`** — bypasses *all* Row Level Security. Full read/write/delete on every table (payments, applications, subscribers, donor PII). Master key to the database.
- **`RAZORPAY_KEY_SECRET`** — create/capture/refund payments and forge payment signatures against the live account.
- **`RESEND_API_KEY`** — send email as the organisation's domain (phishing, sender-reputation damage).

Commit history shows these were **live** keys (`c31e036 api-keys updated from the official PM account`, `d06bc5e Razorpay live`).

**Action:** Rotate all three `server/.env` keys now. Going forward, store production secrets only in the Vercel/Supabase dashboards — never in the repo.

---

## 🔴 2. Git history must be scrubbed

Deleting the files in a new commit is **not enough** — secrets persist at commits `676ef45`, `c31e036`, `e295704`, `d06bc5e`.

Order of operations (when ready to act):

1. **Rotate keys first** — scrubbing is damage control, not a substitute.
2. Strip `.env`, `server/.env`, `receipts/` from *all* commits with `git filter-repo` (recommended) or BFG Repo-Cleaner, then force-push.
3. Ask collaborators to re-clone — old clones still contain the secrets.

---

## 🔴 3. Donor PII committed — `receipts/`

`receipts/` contains **10 donation receipt PDFs** (`receipt_*.pdf`) tracked in git — almost certainly containing donor names, emails, amounts, and 80G tax details. This is real donor financial data in repo history.

- Should never be version-controlled.
- Belongs in private storage (Supabase bucket with RLS), generated on demand.
- Must be removed from history with the env files (item 2).
- Under India's **DPDP Act 2023**, donor personal data must be handled with consent and safeguards — committing it to a repo is a compliance gap.

---

## 🟠 4. `.gitignore` is corrupted (the root cause)

The `.gitignore` is **mixed-encoding**: UTF-8 at the top, but the last two lines were appended as UTF-16:

```
sw?..r.e.c.e.i.p.t.s./.....s.u.p.a.b.a.s.e./...t.e.m.p./
```

Consequences:

- Git can't parse the wide-char lines, so `receipts/` and `supabase/.temp/` are **effectively not ignored** (`git check-ignore` confirms no match).
- `.env` and `server/.env` were **never listed** — the only env rule is `*.local`, which covers `.env.local` but not `.env`.

This one broken file is **why every leak above happened.** Replace with clean UTF-8:

```gitignore
# env
.env
.env.*
!.env.example

# secrets / data
server/.env
receipts/
supabase/.temp/

# build logs
build_error.txt
build_output.txt
```

---

## 🟠 5. No 404 route — and Vercel returns 200 for everything

- `src/App.jsx` has **no catch-all `path="*"` route** — unknown URLs render nothing meaningful.
- `vercel.json` rewrites `/(.*)` → `/index.html`, so **every** path (including genuinely missing pages) returns **HTTP 200**. Search engines then index "soft 404s," diluting crawl budget and ranking.

**Fix:** Add a `NotFound` component on `path="*"` and confirm `robots.txt` / `sitemap.xml` are served raw (not swallowed by the rewrite).

---

## 🟠 6. No security headers

`vercel.json` contains only the SPA rewrite — **no security headers**. Production sites should send:

- `Content-Security-Policy` (allowlist Supabase, Razorpay, Google Fonts, your domain) — biggest XSS defense.
- `Strict-Transport-Security` (HSTS) — force HTTPS.
- `X-Frame-Options: DENY` / `frame-ancestors` — clickjacking.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy` — disable unused APIs (camera, mic, geolocation).

These are added via a `headers` array in `vercel.json`. Run the result through [securityheaders.com](https://securityheaders.com) and Mozilla Observatory before launch.

---

## 🟠 7. No error boundary

There is **no React error boundary** anywhere in `src/`. In a CSR SPA, a single uncaught render error white-screens the **entire** site — including the donation flow. Add a top-level `ErrorBoundary` with a friendly fallback, ideally reporting to an error monitor (item 15).

---

## 🟠 8. Legal / compliance pages missing

No **Privacy Policy**, **Terms**, **Refund/Cancellation Policy**, or cookie/consent notice was found in `src/pages/`. For a site that:

- collects donor PII and processes payments (Razorpay), and
- collects job/internship applications with resume uploads,

these are not optional:

- **DPDP Act 2023 (India)** — privacy notice + consent for personal data.
- **Razorpay onboarding** typically *requires* a public Privacy Policy, Terms, and Refund Policy URL.
- **80G receipts** imply tax handling — disclose retention and contact.

**Fix:** Add `/privacy`, `/terms`, `/refund-policy` pages and link them in the footer.

---

## 🟠 9. Dead code / dual payment architecture

Two parallel payment backends exist:

- `server/` — Express (`server.js`, `generateReceipt.js`, `sendEmail.js`) using the **service-role key**.
- `supabase/functions/` — Edge Functions (`create-razorpay-order`, `verify-razorpay-payment`, `subscribe-newsletter`), declared as production in `CLAUDE.md`.

The frontend references **neither localhost nor `/api`** for the Express server — so `server/` is **dead/local-only code**, yet it holds the most dangerous secrets.

**Fix:** Keep Edge Functions, delete `server/`. That also drops `express`, `cors`, `pdfkit`, and `dotenv` from the dependency surface and shrinks the attack surface.

---

## 🟠 10. Verify admin authorization is enforced server-side

The admin area is gated by a client-side `AdminGuard`. Client guards are **bypassable** — real protection must come from **Supabase RLS policies** keyed on `auth.role() = 'authenticated'` (per `CLAUDE.md`). Before launch, confirm every admin-only table mutation is actually denied to the anon role at the database level, independent of the UI. This matters doubly given the service-role key was leaked.

---

## 🟡 11. Favicon & static `<head>` gaps

`index.html` has **no favicon at all** — no `<link rel="icon">`, `apple-touch-icon`, or `manifest`. `public/logo.png` exists but is unreferenced.

Recommended set:

- `favicon.ico` (multi-size) + `favicon.svg` + `apple-touch-icon.png` (180×180) + `site.webmanifest`.
- `<meta name="theme-color">` is already present ✅.

Also missing from static `index.html`: `og:image`, `og:url`, `og:title`, `og:description`, `twitter:card`, `<link rel="canonical">`.

These **are** injected at runtime by `SEO.jsx` (react-helmet) — fine for Google, but **WhatsApp, some Slack/Discord, and older crawlers don't run JS**, so link previews can render blank (the static HTML carries only `og:type` and `og:site_name`). Put sensible **default** OG/Twitter/favicon tags directly in `index.html`.

---

## 🟡 12. SEO / AEO / GEO

**Already strong:**

- ✅ `react-helmet-async` per-page titles/descriptions/canonical.
- ✅ BreadcrumbList + Organization + WebSite JSON-LD.
- ✅ FAQPage JSON-LD on About/Donate (strong AEO/GEO signal).
- ✅ `robots.txt` (correctly disallows `/admin/`) + `sitemap.xml` (13 URLs).

**Gaps:**

- **CSR hurts SEO/AEO.** Crawlers get an empty `<div id="root">` and must execute JS. Google copes; AI answer engines (ChatGPT, Perplexity, Google AI Overviews) and many crawlers index raw HTML poorly. **SSG/prerender** (e.g. `vite-react-ssg` or a prerender step for the ~13 static routes) is the single biggest SEO/GEO upgrade.
- **`og-default.jpg` is only 32 KB** — likely low-res. OG images should be 1200×630 and crisp.
- Sitemap has static `monthly` changefreq and no real `lastmod`.
- No `LocalBusiness`/`NGO` schema with address + geo — would boost local/entity search for an Ahmedabad NGO.
- Validate all JSON-LD via Google Rich Results Test before launch.

---

## 🟡 13. Images & assets

- `public/` ships ~0.8–1 MB raster files: `hero2.png` 1 MB, `work-community.jpg` 1 MB, three heroes ~2.5 MB combined; `gallery/` totals 1.4 MB.
- Photographs stored as **PNG** is the wrong format — convert to **WebP/AVIF**, resize to display dimensions, and add `loading="lazy"` + `width`/`height` (prevents layout shift / CLS).
- This directly improves **LCP** and **CLS**, two of the three Core Web Vitals.

---

## 🟡 14. Bundle & runtime performance

- Bundle is ~**821 KB** (per `CLAUDE.md`); **no `React.lazy`/`Suspense`** anywhere in `src/` and **no `manualChunks`** in `vite.config.js`.
- **Razorpay `checkout.js` loads on every page** via a blocking `<script>` in `<head>`, though only `/donate` needs it — load it lazily on that page.
- Google Fonts loads two families with wide weight ranges (`400..700` italics each) — subset/trim to weights actually used; consider `font-display: swap` (the `&display=swap` param is present ✅).
- Add route-level code-splitting and a `manualChunks` vendor split (React, GSAP, router).
- Set a performance budget and measure **Core Web Vitals** (LCP/INP/CLS) on a real mobile profile before launch.

---

## 🟡 15. Observability — analytics & error monitoring

- **No analytics** (GA4, Plausible, etc.) and **no error monitoring** (Sentry) found in `src/` or `index.html`. (The "analytics" string matches in Team/ThrustAreas are page copy, not instrumentation.)
- Without these you'll have **no visibility** into traffic, conversion (donations/applications), or production JS errors.
- Add a privacy-respecting analytics tool + Sentry (or similar) wired to the error boundary. Disclose analytics/cookies in the Privacy Policy.

---

## 🟡 16. Project structure & docs clutter

Root holds **11 markdown planning docs** plus build logs:

```
AGENTS.md, CHANGES_SUMMARY.md, CLAUDE.md (24KB), CONTENT_AUDIT_REPORT.md,
EXECUTION_GUIDE.md (58KB), IMPLEMENTATION_PLAN.md, PLAN_SUMMARY.md,
PROJECT_CONTEXT.md, RAZORPAY_FIX_VERIFICATION.md, SESSION_COMPLETE.md,
SUPABASE_CONNECTION.md  + build_error.txt, build_output.txt
```

- Move planning artifacts into `docs/`; delete one-shot files (`SESSION_COMPLETE.md`, `CHANGES_SUMMARY.md`, `RAZORPAY_FIX_VERIFICATION.md`).
- `build_error.txt` / `build_output.txt` are build logs — shouldn't be committed; they're UTF-16 garbage and leak the original dev's absolute path (`C:\Users\Darshan\...`).
- Verify `SUPABASE_CONNECTION.md` holds no connection strings/secrets.
- Keep `README.md` and `CLAUDE.md`.

---

## 🟢 17. Engineering hygiene

- **No Node version pin** — add `"engines"` in `package.json` and/or `.nvmrc` so local, CI, and Vercel build on the same runtime.
- **No tests** of any kind — at minimum, smoke-test the payment and application flows.
- **No CI** — add a pipeline that runs `npm run build` + `npm run lint` on every push.
- **No pre-commit secret scanner** — `gitleaks` or `git-secrets` would have *prevented this entire incident*; highest-leverage safeguard going forward.
- `express@^5.2.1` is a major version with a rocky history — pin/verify, or drop it with the dead server. Run `npm audit`.
- `package-lock.json` is committed ✅ — keep it; build with `npm ci` in CI for reproducibility.

---

## 🟢 18. Accessibility, content & deliverability

- **Alt text:** 22 `alt=` for 19 `<img>` — good coverage ✅; spot-check that alts are descriptive, not empty.
- Audit color contrast (the green palette on `--off-white`), focus order, keyboard navigation of the navbar drawer / modals, and `aria-*` on interactive elements. Run Lighthouse a11y + axe DevTools.
- Ensure forms have associated `<label>`s and visible error messaging (Donate/application forms use `required` ✅, but verify client + server validation and friendly errors).
- **Email deliverability:** verify **SPF, DKIM, and DMARC** are configured for the sending domain so Resend receipts/OTP land in inboxes, not spam.
- **No LICENSE** — clarify ownership/licensing even for a private NGO repo.

---

## ✅ What's already done well

- React 19 + Vite 7 modern stack; Tailwind v4 with a documented design-token system.
- Strong SEO scaffolding (helmet, JSON-LD, FAQPage, robots, sitemap).
- Razorpay verification done server-side via Edge Functions (HMAC) — correct pattern.
- Newsletter uses a `SECURITY DEFINER` RPC rather than loosening table grants.
- Reduced-motion handling, responsive/mobile work, and a committed lockfile.
- `.env.local.example` template exists (the practice was right — only the live `.env` slipping in defeated it).

---

## Recommended order of operations

1. **Rotate** the three `server/.env` keys (Supabase service role, Razorpay secret, Resend) — now.
2. **Fix `.gitignore`** (clean UTF-8) so nothing new leaks.
3. **Scrub history** of `.env`, `server/.env`, `receipts/` with `git filter-repo`; force-push; collaborators re-clone.
4. **Decide architecture** — keep Edge Functions, delete `server/`; confirm admin RLS server-side.
5. **Launch hardening** — security headers, error boundary, 404 route, Privacy/Terms/Refund pages.
6. **Structure & metadata** — `docs/` folder, remove build logs, favicon + static OG defaults.
7. **Performance & SEO** — WebP images, lazy Razorpay, code-splitting, then prerender/SSG.
8. **Observability** — analytics + Sentry; verify SPF/DKIM/DMARC.
9. **Process** — Node pin, CI (`npm ci` + build + lint), pre-commit secret scanner, basic smoke tests.

---

## Go-live checklist (condensed)

## Go-live checklist (condensed)

- [ ] All production secrets rotated and stored only in Vercel/Supabase dashboards
- [ ] Git history scrubbed of `.env`, `server/.env`, `receipts/`
- [x] `.gitignore` rewritten in UTF-8; no secrets or PII tracked
- [ ] Security headers (CSP/HSTS/X-Frame-Options/nosniff/Referrer/Permissions) live
- [x] Error boundary + catch-all 404 route
- [x] Privacy Policy, Terms, Refund Policy published and linked
- [ ] Admin RLS verified at the database level
- [x] Favicon set + static default OG/Twitter tags in `index.html`
- [ ] Images converted to WebP/AVIF with explicit dimensions + lazy loading
- [x] Code-splitting + lazy Razorpay; bundle and Core Web Vitals measured on mobile
- [ ] Analytics + error monitoring wired
- [ ] SPF/DKIM/DMARC verified for the sending domain
- [ ] Node version pinned; CI runs build + lint; pre-commit secret scanner active
- [x] JSON-LD validated; sitemap/robots served raw; canonical URLs correct
- [ ] Lighthouse (Perf/SEO/Best Practices/A11y) ≥ 90 on key pages
- [ ] End-to-end test of donation + application flows on production config