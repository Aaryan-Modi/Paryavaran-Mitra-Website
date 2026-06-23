# Paryavaran Mitra — Website Redevelopment

A modern React + Vite redevelopment of [paryavaranmitra.org.in](https://paryavaranmitra.org.in/), a Gujarat-based environmental NGO working on ecological justice, education, and policy since 1997.

## Tech Stack

- **React 19** + **Vite 7** (SWC)
- **React Router v6** for routing
- **Supabase** — PostgreSQL DB + Auth + Storage + Edge Functions (BaaS)
- **Resend.com** — transactional email for newsletter OTP
- **GSAP 3** + ScrollTrigger for horizontal scroll animations (Timeline)
- **Tailwind CSS v4** (imported via `@import "tailwindcss"` in index.css, utility-first as fallback)
- **Lucide React** for icons
- **Google Fonts**: `Lora` (serif) + `DM Sans` (sans-serif)
- **react-helmet-async** — per-page `<title>`, meta tags, Open Graph, canonical URLs, JSON-LD structured data

## Design System

All design tokens live in `src/index.css` as CSS custom properties:

| Token | Value | Use |
|---|---|---|
| `--green-deep` | `#3a5a40` | Primary brand, headings |
| `--green-mid` | `#588157` | Secondary accents |
| `--green-soft` | `#a3b18a` | Borders, faint accents |
| `--green-pale` | `#e9ecd2` | Light backgrounds |
| `--accent-terracotta` | `#c87965` | CTAs, badges |
| `--accent-olive` | `#8b9973` | Secondary accent |
| `--off-white` | `#faf9f6` | Page background |
| `--font-serif` | `"Lora"` | Headings, pull quotes |
| `--font-sans` | `"DM Sans"` | Body copy, UI |
| `--spacing-section` | `44px` | Section vertical padding |
| `--spacing-block` | `36px` | Sub-section padding |
| `--container-max-width` | `1350px` | Max layout width |
| `--container-padding` | `20px / 40px / 64px` | Responsive side padding |

**Rules:**
- Never hard-code colors — always use design tokens
- Never use `Inter` or `Playfair Display` — always `var(--font-sans)` / `var(--font-serif)`
- Never exceed 70px vertical section padding

## File Structure

```
src/
  lib/
    supabase.js         — Supabase client (gracefully no-ops if env not set)
    useReveal.js        — Global GSAP ScrollTrigger reveal hook (mounted once in PublicLayout)
  data/
    projects.js         — Static seed data for 6 projects (swap to DB query when admin is connected)
  components/
    Loader/             — Site entry loader: GSAP brand-reveal (Lora wordmark letter rise + rule draw + curtain lift); plays once per hard load via module flag; skipped under prefers-reduced-motion
    Hero/               — Home hero: horizontal marquee filmstrip + editorial text (stat cards removed 2026-05-19)
    PageHero/           — Shared page header for all non-home pages
    Timeline/           — GSAP horizontal story scroll — dark green bg, 460px cards, stagger animation (NOT used on home page; replaced by StoryTeaser in Home.jsx)
    Navbar/             — Sticky top nav
    Footer/             — Site footer (includes OTP newsletter flow + Staff Login link)
    WhyNow/             — "Why Now" section (home)
    ThrustAreasPreview/ — Work areas editorial list (home) — numbered <ol> rows replacing card grid; updated 2026-06-10
    ImpactNumbers/      — Impact stat counters (home)
    AboutPreview/       — About snippet (home)
    TeamCarousel/       — Leadership team carousel
    PersonModal/        — Bio modal for team members
    Work/               — Work section component
    Projects/           — Old projects listing component (superseded by src/pages/Projects.jsx)
    ProcessFlow/        — Process illustration
    PolicyTimeline/     — Policy events timeline
    ThrustTOC/          — Nested thrust areas table of contents with scrollspy/mobile index for restructured archival thrust content
    ContextBox/         — Contextual info box
    InfoButton/         — Floating info/help button
    SEO/                — SEO.jsx (per-page Helmet tags + BreadcrumbList JSON-LD) + OrgSchema.jsx (global Organization/WebSite @graph)
    donate/             — Donation card, form, event donation sub-components
  pages/
    Home.jsx            — Hero → ImpactNumbers → WhyNow → StoryTeaser → ThrustAreasPreview (StoryTeaser links to /about#journey; ImpactNumbers moved up from bottom)
    Projects.jsx        — Full projects page with PageHero, featured card, grid, filter
    About.jsx           — About overview (uses PageHero)
    about/
      ThrustAreas.jsx   — Detailed thrust areas report with restructured EPH, CCLS, training, SDG, CDM archives, and sticky navigation
      Team.jsx          — Full team page
      VisionValues.jsx  — Vision, mission, values
    Contribute.jsx      — Contribute overview; "Explore Open Roles" modal fetches live openings from DB via useAllOpenings(); shows "No roles currently open" when DB is empty; when roles exist shows them grouped by type with links to career sub-pages (uses PageHero)
    FullTime.jsx        — Full-time careers; shows open roles section only when DB has active full-time openings; includes optional resume upload (uses PageHero)
    PartTime.jsx        — Part-time careers; same conditional structure + optional resume upload (uses PageHero)
    Internship.jsx      — Internship program; "Student Stories" testimonial section is only rendered when active internship openings exist in DB; intern images go in /public/interns/ (5 interns: akshay-menon.jpg, ankit-yadav.jpg, mitchelle-simon.jpg, sarbajeet-jena.jpg, eesha-mishra.jpg); includes optional resume/permission-letter upload (uses PageHero)
    Donate.jsx          — Donation page with impact tiers (uses PageHero)
    Publications.jsx    — Magazine archive + books (uses PageHero)
  admin/
    AdminGuard.jsx      — Auth guard — wraps /admin/* routes, redirects to /admin/login if unauthed
    AdminLogin.jsx      — Login page (no public nav/footer)
    AdminLayout.jsx     — Sidebar nav + Outlet — wraps all admin sub-pages
    AdminDashboard.jsx  — Dashboard with stat cards
    pages/              — Individual admin CRUD pages (to be added by Codex)
      AdminPublications.jsx  — Codex Task 1
      AdminOpenings.jsx      — Codex Task 2
      AdminApplications.jsx  — Codex Task 3
      AdminPayments.jsx      — Codex Task 4
      AdminContent.jsx       — Codex Task 5
      AdminProjects.jsx      — Codex Task 6
      AdminSubscribers.jsx   — Codex Task 7
supabase/
  migrations/
    001_initial_schema.sql  — All tables, RLS policies, seed data
    002_newsletter_subscribe_fn.sql  — newsletter_subscribe() SECURITY DEFINER RPC
    003_seed_footer_content.sql      — Seeds all 19 footer fields into site_content (MANUAL: run in SQL Editor)
  functions/
    send-otp/index.ts       — Generates + emails 6-digit OTP via Resend
    verify-otp/index.ts     — Verifies OTP, marks subscriber as verified
    create-razorpay-order/index.ts — Creates Razorpay order + saves pending payment to DB
    verify-razorpay-payment/index.ts — Verifies HMAC + updates payment status + sends receipt email
.env.local.example          — Template for VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY
```

## Key Patterns

### SEO / GEO — implemented 2026-06-10
All public pages use `react-helmet-async` for metadata:
- `HelmetProvider` wraps `<App />` in `src/main.jsx`
- `src/components/SEO/SEO.jsx` — reusable component; props: `title`, `description`, `ogImage` (default `/og-default.jpg`), `path`, `breadcrumbs` (optional `{name,url}[]`), `faqItems` (optional `{q,a}[]`). Sets `<title>`, meta description, OG tags, Twitter card, canonical link, optional BreadcrumbList JSON-LD, and optional FAQPage JSON-LD.
  - Title format: `"{title} – Paryavaran Mitra"` or default home title when no title prop given.
  - Canonical base: `https://paryavaranmitra.org.in`
  - FAQPage JSON-LD: pass `faqItems={[{q, a}, ...]}` to emit a `FAQPage` schema block — highest-leverage GEO signal for AI search engines (ChatGPT, Perplexity, Google AI Overviews). Currently active on About (4 Q&As) and Donate (3 Q&As).
- `src/components/SEO/OrgSchema.jsx` — global Organization + WebSite JSON-LD `@graph`; rendered once at top of `App.jsx` inside Router, outside Routes.
- `public/robots.txt` — blocks `/admin/`, references sitemap.
- `public/sitemap.xml` — 13 public URLs (incl. /media added 2026-06-11), monthly changefreq.
- Media.jsx received its missing `<SEO>` tag on 2026-06-11 (title "Media & Gallery", path `/media`, breadcrumbs).
- Default OG image must be placed at `/public/og-default.jpg` for social shares to work.

### PageHero
All non-home pages use `<PageHero>` for their header area. Props:
- `eyebrow` — small uppercase label above title
- `title` — main h1
- `subtitle` — italic serif text below title
- `bgImage` — optional URL; defaults to solid green gradient
- `align` — `"center"` (default) | `"left"`
- `children` — optional JSX (buttons, feature badges, credentials)

### Supabase Client
Import from `src/lib/supabase.js`. The client is `null` if env vars are not set — always null-check before calling:
```js
import { supabase } from '../lib/supabase'
if (supabase) { /* safe to query */ }
```

### useOpenings / useAllOpenings (src/lib/useOpenings.js)
- `useOpenings(type)` — fetches active openings filtered by type (`"full-time"` | `"part-time"` | `"internship"`)
- `useAllOpenings()` — fetches ALL active openings across types (used by Contribute page modal)
- `submitApplication(formElement, type)` — handles form submission; if a `name="resume"` file input is present, uploads to Supabase Storage `resumes` bucket and saves the public URL to `applications.resume_url`

### Career Pages — Open Roles Pattern
Each career page (FullTime, PartTime, Internship) shows the "Open Roles" section **only** when the DB has active openings for that type. When the DB is empty (default), only the form is shown. The Contribute page modal dynamically reflects this — shows "No roles currently open" when DB has no active openings.

### Internship Testimonials — updated 2026-05-20
Visible **only** when there is at least one active internship opening in `job_openings`. Intern photos must be placed at `/public/interns/` with these exact filenames:
- `akshay-menon.jpg`
- `ankit-yadav.jpg`
- `mitchelle-simon.jpg`
- `sarbajeet-jena.jpg`
- `eesha-mishra.jpg`

### AdminApplications — Inquiry vs Application — updated 2026-05-20
The panel tags every row as **"Inquiry"** (no `opening_id`) or **"Application"** (linked to a specific opening). A summary bar shows counts for each. The filter bar has a "Type" dropdown. The detail popup shows: contact info section, applied role section (if applicable), all parsed form fields, resume PDF button, and inline status-change buttons.

### Admin Area
- All `/admin/*` routes are wrapped by `<AdminGuard>` which checks Supabase session
- `AdminLayout` uses React Router `<Outlet>` — admin sub-pages are nested `<Route>` children in `App.jsx`
- Shared admin CSS classes (table, buttons, badges, inputs) are in `src/admin/AdminLayout.css`
- When adding a new Codex admin page: create the file, then add `<Route path="slug" element={<AdminPage />} />` inside the `/admin` route in `App.jsx`

### Motion System — added 2026-06-11
Site-wide animation layer; all additive, no structural/data changes:
- **Loader** (`src/components/Loader/`) — full-screen `--green-deep` brand reveal on hard page load only (module-level `hasPlayed` flag, not sessionStorage). Rendered inside `PublicLayout`; admin never sees it.
- **useReveal** (`src/lib/useReveal.js`) — mounted once in `PublicLayout`. On every route change it: (1) fades up every `section` except `.hero`, `.page-hero`, and `[data-no-reveal]`; (2) stagger-reveals children of any `[data-reveal-children]` container. Uses `once: true` triggers, `gsap.context` revert on route change, and **`clearProps: "transform,opacity"`** — required because a lingering inline transform on a section creates a containing block that breaks `position: fixed` modals (Donate QR, Contribute roles, PDF viewer).
- **`data-reveal-children`** currently on: story-teaser chapters (Home), WhyNow pillars, ThrustAreasPreview list, Projects grid, Donate impact tiers. DB-loaded grids that mount after fetch simply appear without stagger — acceptable, never hidden.
- **Page transitions** — `.page-transition` wrapper div in `PublicLayout` (CSS `pageEnter` keyframe; replays naturally since PublicLayout remounts per route). No exit animations.
- **PageHero entrance** — CSS-only staggered rise (eyebrow → title → subtitle → body) in `PageHero.css`.
- **Hero (home) entrance** — `.hero__content > *` staggered `rise` keyframes in `index.css`.
- **Micro-interactions** in `index.css`: brand `::selection`, slim green scrollbar, `:focus-visible` ring, button press scale scoped to `main`.
- **Reduced motion**: global `@media (prefers-reduced-motion: reduce)` kill switch in `index.css`; Loader and useReveal also check it in JS.
- **three.js intentionally NOT added** — bundle is already 821KB; three.js would add ~600KB and hurt LCP/SEO. GSAP covers all motion needs.

### Footer Dynamic Content — updated 2026-06-11
`Footer.jsx` reads all contact/social/registration fields from Supabase `site_content` (section `"footer"`) on mount. A `DEFAULT_FOOTER` constant at the top of the file holds the live hardcoded values as fallback so the footer always renders. A helper `fc(key)` returns `content[key] || DEFAULT_FOOTER[key] || ""`. Social links and optional contact fields are only rendered when non-empty (`{fc("facebook_url") && <a ...>}`). Seed the 19 fields by running `supabase/migrations/003_seed_footer_content.sql` in the Supabase SQL Editor. Admin edits via `AdminContent.jsx` (Footer Information section) are reflected on next page load.

**FOOTER_FIELDS keys** (AdminContent.jsx ↔ Footer.jsx contract):
`address`, `email_primary`, `email_secondary`, `phone_primary`, `phone_secondary`, `facebook_url`, `instagram_url`, `youtube_url`, `linkedin_url`, `human_quote`, `gujarati_quote`, `gujarati_attr`, `reg_number`, `pan`, `g80_cert`, `cert_12aa`, `guidestar_id`, `copyright_year`, `brand_tagline`

### Newsletter Flow — updated 2026-05-20
Footer calls `supabase.rpc("newsletter_subscribe", { p_email })` — a `SECURITY DEFINER` PostgreSQL function defined in `supabase/migrations/002_newsletter_subscribe_fn.sql`. **This migration must be run in the Supabase SQL Editor** (Dashboard → SQL Editor → paste and run the file). The function runs as the table owner (postgres role), bypassing the anon role's missing `INSERT` privilege on `newsletter_subscribers` — the root cause of "Could not save your email" errors. The function does `INSERT ... ON CONFLICT (email) DO NOTHING`, so re-subscribing is silent. Email is saved with `verified: false` and appears in AdminSubscribers immediately. Edge functions (`send-otp`, `verify-otp`) and Resend are no longer used but files are preserved.

### Routing
Defined in `src/App.jsx`:
- `/` → Home
- `/projects` → Projects
- `/about` → About (+ sub-routes `/about/vision`, `/about/thrust-areas`, `/about/team`)
- `/contribute` → Contribute (+ `/contribute/full-time`, `/contribute/part-time`, `/contribute/internships`)
- `/publications` → Publications
- `/donate` → Donate
- `/admin/login` → AdminLogin (no nav/footer)
- `/admin` → AdminLayout (nested: index=Dashboard, + future Codex routes)

Public pages are wrapped in `<PublicLayout>` (Navbar + children + Footer + InfoButton).  
Admin pages bypass PublicLayout entirely — they have their own sidebar.

### GSAP Horizontal Scroll (Timeline)
`src/components/Timeline/` implements a pinned horizontal GSAP scroll. 5 story chapters on a dark `--green-deep` background. Cards are 460px wide with frosted-glass styling, ghost numbers, per-chapter accent bars, and a staggered entrance animation. **As of 2026-05-19, Timeline is NOT rendered on the home page** — it was replaced by `StoryTeaser` (inline in `Home.jsx`). The component is preserved for possible future use.

### Navbar
- Fixed height 72px, always visible. Base background `rgba(255,255,255,0.22)` with `backdrop-filter: blur(12px)` ensures text is always legible regardless of dark/light backgrounds behind it. Scrolled state changes to full `--off-white`.
- Hover-stuck active state fix: on every route change, a `requestAnimationFrame` trick briefly sets `pointer-events: none` on all `.navbar__link` elements to flush the browser's stuck `:hover` state.

### Design Rules (enforced)
- Never use emojis in any public-facing component — use Lucide React icons instead
- No hardcoded colors — always use design tokens from `src/index.css`
- No `--accent-orange` — use `--accent-terracotta` or `--accent-olive`
- Section padding must use `var(--spacing-section)` (44px) or `var(--spacing-block)` (36px)
- Alternate section backgrounds for visual rhythm: `--off-white` → `--green-pale` → `--green-numbers` etc.

### Eyebrow Helper Classes — added 2026-06-10
Two utility classes in `src/index.css` for differentiated eyebrow treatments:
- `.eyebrow-serif` — Lora italic, 0.9rem, `--text-mid`, no caps/tracking (used on StoryTeaser in Home.jsx)
- `.eyebrow-ruled::after` — appends a 2rem horizontal rule after the label text (used on WhyNow in WhyNow.jsx)
Compose with the component's own eyebrow class: e.g. `className="whynow__eyebrow eyebrow-ruled"`. Do NOT apply to Hero or ImpactNumbers eyebrows.

### Editorial polish — updated 2026-06-10
- **ImpactNumbers:** "Since 1997" absolute watermark (top-right, `--green-mid`, 55% opacity). Eyebrow has a 3px `--accent-terracotta` left border. Grid is `1.4fr 1fr 1fr` (asymmetric). First stat (`939+`) renders at `clamp(3.5rem, 7vw, 5.5rem)` with bolder label.
- **WhyNow blockquote:** Large `"` quote character (Lora, 5rem, `--green-soft`, 40% opacity) as `::before`. Background is `--green-pale` with generous padding; no left border. Pillars have a transparent left border that turns `--accent-terracotta` on hover.
- **StoryTeaser chapters:** Chapter numbers enlarged to `clamp(2rem, 4vw, 3rem)`, weight 400, `opacity: 0.5`. Chapters 2–4 have staggered `margin-left` (1.5rem / 3rem / 1.5rem) that resets to 0 on mobile.
- **Hero:** "understanding" is wrapped in `.hero__title-accent` — a `::after` pseudo-element draws a wavy terracotta (`#c87965`) SVG underline via `background: url(...)` repeat-x.
- **Grain texture:** SVG noise opacity raised from `0.04 → 0.065`, outer opacity from `0.5 → 0.65`.

### Mobile (≤ 900px / ≤ 768px) — implemented 2026-05-18
- **Navbar**: Hamburger button at top-left replaces the link row on mobile (≤ 900px). Slide-in drawer from the left with full nav links and accordion for Contribute sub-links. Web view unchanged.
- **Footer**: Quick Links column (`footer__col:first-child`) is hidden on mobile via CSS. All other columns remain.
- **Thrust Areas**: Left nav (`thrust-content__nav` / `ThrustTOC`) and right context pane (`thrust-context` — "Readable archives" / "Factual handling") are hidden on mobile. The full content center column is shown.
- **Media page**: Gallery items open a custom card-stack image viewer instead of a new tab. The viewer shows cards in a 3-D stack; pressing Next slides the top card down (revealing the one below); pressing Previous brings the last card back to the top. Keyboard arrows + Escape are supported. Desktop and mobile both use this viewer.
- All page grids collapse gracefully: 3-column → 2-column → 1-column at 900px / 768px / 420px thresholds. Do not add fixed column counts without responsive overrides.

### Donate / Razorpay Flow — updated 2026-05-22
**Architecture:** Supabase Edge Functions (serverless, no local server required)

**Frontend Flow:**
1. `src/pages/Donate.jsx` collects donor info + amount
2. Calls Edge Function: `${VITE_SUPABASE_URL}/functions/v1/create-razorpay-order`
3. Edge Function creates Razorpay order + saves pending payment to DB
4. Frontend opens Razorpay checkout modal
5. After payment, callback calls: `${VITE_SUPABASE_URL}/functions/v1/verify-razorpay-payment`
6. Edge Function verifies signature + updates `payment_status` to "success" + sends receipt email via Resend

**Edge Functions:**
- `supabase/functions/create-razorpay-order/index.ts` — Create order via Razorpay API, save to DB
- `supabase/functions/verify-razorpay-payment/index.ts` — Verify HMAC signature, update payment, send email

**Environment Setup:**
1. Set in Supabase dashboard → Settings → Edge Functions (environment variables):
   - `RAZORPAY_KEY_ID` (from Razorpay dashboard, format: `rzp_test_...`)
   - `RAZORPAY_KEY_SECRET` (from Razorpay dashboard)
   - `RESEND_API_KEY` (already set for newsletter)

2. Deploy Edge Functions:
   ```bash
   supabase functions deploy create-razorpay-order
   supabase functions deploy verify-razorpay-payment
   ```

3. Set in `.env.local`:
   - `VITE_RAZORPAY_KEY_ID` (public key, shown in Razorpay modal)
   - `VITE_SUPABASE_URL` (already set)

**Frontend Guards:**
- Checks `window.Razorpay` exists before opening modal
- Checks `orderResponse.ok` before proceeding
- Checks `order.id` before calling `razor.open()`
- Error handling: displays specific error messages from Edge Functions

**Why Edge Functions?**
- No server deployment needed (works on Vercel production)
- Integrates with Supabase (one less service to manage)
- Cold-start friendly for occasional payment requests
- Secure: Razorpay secret never exposed to frontend

**Local Development:**
- Edge Functions can be tested locally with `supabase functions serve` (if using CLI)
- Or develop against deployed Edge Functions (recommended)

### Donate QR Flow
Donate page submit shows a QR code modal. QR image must be placed at `/public/donate-qr.png`. The modal includes UPI instructions and 80G receipt guidance.

### Payments DB Columns (actual Supabase, not migration file)
The live Supabase `payments` table uses: `donor_name`, `donor_email`, `donor_phone`, `amount`, `tier`, `message`, `razorpay_order_id`, `razorpay_payment_id`, `payment_status` (values: "pending" / "success"), `created_at`. AdminPayments.jsx uses these column names. The migration file `001_initial_schema.sql` is outdated for this table — do NOT use it as source of truth for payments columns. **Never alter payments table columns.**

## Database Tables (Supabase)

| Table | Purpose |
|---|---|
| `site_content` | Admin-editable key-value text (footer address, about mission, etc.) |
| `projects` | Project cards at /projects |
| `team_members` | Team page data |
| `publications` | PDFs uploaded by admin |
| `payments` | Donation records from Donate page |
| `job_openings` | Job/internship postings (admin creates, career pages display) |
| `applications` | Applications submitted from career pages |
| `newsletter_subscribers` | OTP-verified email subscribers |

RLS: All tables have public SELECT where user-facing. INSERT open for payments/applications/newsletter. All mutations otherwise require `auth.role() = 'authenticated'`.

## Development

```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run preview # Preview production build
```

## Supabase Setup (one-time)

```bash
# 1. Copy env template
cp .env.local.example .env.local
# Edit with your Supabase URL + anon key

# 2. Run migration in Supabase SQL Editor (paste contents of):
supabase/migrations/001_initial_schema.sql

# 3. Create storage buckets in Supabase dashboard:
#    - publications (public)
#    - resumes (private)

# 4. Deploy edge functions
supabase functions deploy send-otp
supabase functions deploy verify-otp
supabase functions deploy create-razorpay-order
supabase functions deploy verify-razorpay-payment

# 5. Set environment secrets for Edge Functions (Supabase dashboard → Settings → Edge Functions)
supabase secrets set RESEND_API_KEY=re_xxxx
supabase secrets set RAZORPAY_KEY_ID=rzp_test_xxxx
supabase secrets set RAZORPAY_KEY_SECRET=xxxxx

# 6. Create admin user in Supabase → Auth → Users
```
