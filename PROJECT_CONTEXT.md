# Project Context — Paryavaran Mitra Website

_Last updated: 2026-05-14_

## What this is

A complete redevelopment of [paryavaranmitra.org.in](https://paryavaranmitra.org.in/) from scratch.  
The original site is outdated. The goal is a modern, minimal, story-driven website that extends the brand while feeling editorial and credible — not corporate or NGO-generic.

## Architecture

- **Frontend**: React 19 + Vite 7 (SWC), React Router v6, GSAP 3 + ScrollTrigger, Tailwind CSS v4, Lucide React
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **Email**: Resend.com (for newsletter OTP verification)
- **Fonts**: `Lora` (serif) + `DM Sans` (sans-serif)
- **Design tokens**: `src/index.css` — see CLAUDE.md for full table

## What's been built

### Design system
- **Fonts**: `Lora` + `DM Sans`. Never use Playfair Display or Inter.
- **Color tokens** in `src/index.css`: deep greens, muted terracotta, off-white backgrounds.
- **Spacing tokens**: `--spacing-section: 44px`, `--spacing-block: 36px`. Intentionally compact.

### Pages — completion status

| Page | Status | Notes |
|---|---|---|
| Home | Partial | Hero + WhyNow + Timeline + ThrustAreasPreview + ImpactNumbers. No projects section yet. |
| About (overview) | Complete | Uses PageHero. Has history, vision/mission, objectives, thrust list, leadership. |
| About / ThrustAreas | Built | Uses PageHero. Hierarchical thrust-area report with nested scrollspy navigation, restructured EPH/CCLS/training/SDG/CDM archives, stats, image regions, and responsive disclosure records. |
| About / Team | Built | Full team page with grid. Check if it uses PageHero. |
| About / VisionValues | Built | Check if it uses PageHero. |
| Contribute (overview) | Complete | Uses PageHero. Has open roles modal, donate teaser, Green Catalyst section. |
| Contribute / FullTime | Complete | Uses PageHero. Needs dynamic openings from DB + application form (Gemini CLI task). |
| Contribute / PartTime | Complete | Uses PageHero. Needs dynamic openings from DB + application form (Gemini CLI task). |
| Contribute / Internship | Complete | Uses PageHero. Needs dynamic openings from DB + application form (Gemini CLI task). |
| Donate | Complete | Uses PageHero. Needs payment record save to Supabase (Gemini CLI task). |
| Publications | Complete | Uses PageHero. Magazine archive + books. Admin upload exists; public page still reads hardcoded data. |
| Projects | Complete | Uses PageHero. Featured card + 5-card grid, filter by status. Data from `src/data/projects.js`; admin DB CRUD exists for later switch. |
| Admin / Login | Complete | `/admin/login` — Supabase email+password auth. No public nav/footer. |
| Admin / Dashboard | Complete | `/admin` — stat cards, what-you-can-manage overview. Protected by AdminGuard. |
| Admin / Publications | Complete | Uploads PDFs to Supabase Storage `publications`, inserts/deletes `publications` rows. |
| Admin / Openings | Complete | CRUD for `job_openings`, with active/inactive status badges. |
| Admin / Applications | Complete | Read-only application viewer with opening/type/status filters, detail modal, and status updates. |
| Admin / Payments | Complete | Read-only donations table with date/tier filters and filtered CSV export. |
| Admin / Content | Complete | Edits footer/about `site_content` keys and manages team member CRUD. |
| Admin / Projects | Complete | Full `projects` CRUD, comma-separated tags, status badges, generated slug on create, Up/Down sort persistence. |
| Admin / Subscribers | Complete | Subscriber table with verified filter, CSV export, badges, and cleanup button for old unverified rows. |

### Components built
- `PageHero` — shared header for all non-home pages
- `Timeline` — 5-chapter horizontal GSAP scroll, story card format
- `AdminGuard` — session-check wrapper, redirects to `/admin/login`
- `AdminLayout` — sidebar nav for all admin pages (Outlet-based)
- `AdminDashboard` — overview with stat counts from Supabase
- `AdminLogin` — email+password login card

### Key new files this session
| File | Purpose |
|---|---|
| `src/lib/supabase.js` | Supabase client (gracefully no-ops if env not set) |
| `src/data/projects.js` | Static seed data for 6 projects (swap to DB query later) |
| `src/pages/Projects.jsx` + `.css` | Projects page — featured + grid layout |
| `src/admin/AdminGuard.jsx` | Route protection |
| `src/admin/AdminLogin.jsx` + `.css` | Login page |
| `src/admin/AdminLayout.jsx` + `.css` | Sidebar layout + shared admin CSS |
| `src/admin/AdminDashboard.jsx` + `.css` | Dashboard page |
| `src/admin/pages/AdminPublications.jsx` | Publications upload/admin table |
| `src/admin/pages/AdminOpenings.jsx` | Job openings CRUD admin page |
| `src/admin/pages/AdminApplications.jsx` | Applications viewer, filters, detail modal, status update |
| `src/admin/pages/AdminPayments.jsx` | Donations read-only table, filters, CSV export |
| `src/admin/pages/AdminSubscribers.jsx` | Newsletter subscriber table, verified filter, CSV export, stale cleanup |
| `src/admin/pages/AdminContent.jsx` | Footer/about content editor and team member CRUD |
| `src/admin/pages/AdminProjects.jsx` | Project CRUD and persisted sort-order controls |
| `supabase/migrations/001_initial_schema.sql` | Full DB schema + RLS + seed data |
| `supabase/functions/send-otp/index.ts` | OTP email sender (Resend) |
| `supabase/functions/verify-otp/index.ts` | OTP verifier |
| `.env.local.example` | Env var template |

## What still needs work

### High priority — Codex (CRUD admin pages)
Give each task individually with this preamble:
> "React 19 + Vite. Supabase client from `src/lib/supabase.js`. Admin pages are children of `AdminLayout`. Shared CSS in `src/admin/AdminLayout.css` (classes: `.admin-table`, `.admin-btn--primary`, `.admin-btn--danger`, `.admin-badge--green`, `.admin-input`). Design tokens: `--green-deep #3a5a40`, `--off-white #faf9f6`, `--accent-terracotta #c87965`. DM Sans / Lora fonts."

- [x] **Codex 1** — `src/admin/pages/AdminPublications.jsx` — PDF upload to Supabase Storage `publications` bucket + table CRUD
- [x] **Codex 2** — `src/admin/pages/AdminOpenings.jsx` — job openings CRUD (type/title/dept/description/requirements/salary/deadline/is_active)
- [x] **Codex 3** — `src/admin/pages/AdminApplications.jsx` — filterable read-only viewer, status update (pending/shortlisted/rejected)
- [x] **Codex 4** — `src/admin/pages/AdminPayments.jsx` — read-only table + CSV export
- [x] **Codex 5** — `src/admin/pages/AdminContent.jsx` — key-value editor grouped by section (footer, about, team members CRUD)
- [x] **Codex 6** — `src/admin/pages/AdminProjects.jsx` — full CRUD + sort order for projects table
- [x] **Codex 7** — `src/admin/pages/AdminSubscribers.jsx` — table of verified/unverified, CSV export, delete old unverified

All Codex admin routes are now added in the `/admin` nested route block in `src/App.jsx`.

### High priority — Gemini CLI (mechanical updates to existing pages)
Give each task individually with the same context preamble above.

- [ ] **Gemini 1** — `FullTime.jsx`, `PartTime.jsx`, `Internship.jsx` — `useEffect` to fetch `job_openings` filtered by type from Supabase, replace hardcoded roles
- [ ] **Gemini 2** — Application form on each career page: name/email/phone/cover letter/resume upload → insert into `applications` table
- [ ] **Gemini 3** — `Footer.jsx` — fetch address/email/phone/reg numbers from `site_content` table with hardcoded fallbacks
- [ ] **Gemini 4** — `Donate.jsx` — on form submit, insert into `payments` table (status: "pending")
- [ ] **Gemini 5** — `Projects.jsx` — replace `src/data/projects.js` with DB-backed `projects` query while preserving featured card/filter behavior
- [ ] **Gemini 6** — `Publications.jsx` — replace hardcoded publication data with DB-backed `publications` query

### Medium priority — Claude Code
- [ ] **About sub-pages** (`Team.jsx`, `VisionValues.jsx`) — verify each uses PageHero; apply if not. `ThrustAreas.jsx` already uses PageHero.
- [ ] **Navbar** — review for font/spacing token alignment; may still reference old fonts
- [ ] **WhyNow section** (home) — review for design consistency
- [ ] **ThrustAreasPreview** + **ImpactNumbers** (home) — review padding/font consistency
- [ ] **CareerPages.css** — still has `#1a472a` hardcodes instead of `var(--green-deep)`; also may have `font-family: 'Inter'`
- [ ] **Home page** — add Projects section / "Our Work" teaser that links to `/projects`

### Low priority
- [ ] Replace all Unsplash placeholder images with real NGO photography
- [ ] Replace placeholder team photos (`photoUrl: ""`) with real images
- [ ] Publications magazine covers — currently placeholder images
- [ ] Real payment gateway integration (currently simulated + writes "pending" to DB)
- [ ] Mobile responsiveness — multiple pages need testing
- [ ] Hero slider (home) — text and layout could be improved

## Database schema (Supabase PostgreSQL)

All tables defined in `supabase/migrations/001_initial_schema.sql`. Tables:
- `site_content` — key-value for admin-editable text (section + key unique)
- `projects` — project cards shown at /projects
- `team_members` — team page data
- `publications` — PDFs uploaded by admin
- `payments` — donation records
- `job_openings` — postings created by admin, shown on career pages
- `applications` — from public career forms
- `newsletter_subscribers` — OTP-verified email subs

RLS: all tables public-readable where appropriate; mutations require `auth.role() = 'authenticated'`.

Admin route coverage in `src/App.jsx`:
- `/admin/publications`
- `/admin/openings`
- `/admin/applications`
- `/admin/payments`
- `/admin/subscribers`
- `/admin/content`
- `/admin/projects`

Admin implementation notes:
- Supabase client is guarded in all new admin pages; missing env vars show error/empty states instead of crashing.
- `AdminLayout.css` now includes shared admin helpers for panels, forms, alerts, filters, table actions, status selects, and the applications detail modal.
- `AdminProjects.jsx` creates `projects.slug` from the title because the DB requires `slug`, although the visible form mirrors the public project content shape.
- `AdminContent.jsx` writes requested `site_content` keys exactly: `registration_number`, `ngo_quote`, `mission_text`, `founding_year`, `founder_quote`. Existing seed keys like `regd_no`, `mission`, and `founded` remain in the DB unless migrated/cleaned later.
- `AdminSubscribers.jsx` attempts to delete stale unverified rows; the migration currently has admin SELECT for subscribers but may need an authenticated DELETE policy for this action in production.

## Supabase setup checklist (for developer)

1. Create free project at supabase.com
2. Copy `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` from Settings → API
3. Create `.env.local` using `.env.local.example`
4. Run `supabase/migrations/001_initial_schema.sql` in Supabase SQL Editor
5. Create Storage buckets: `publications` (public), `resumes` (private)
6. Deploy edge functions: `supabase functions deploy send-otp && supabase functions deploy verify-otp`
7. Set secret: `supabase secrets set RESEND_API_KEY=re_xxxx`
8. Create admin user in Supabase → Auth → Users

## Design decisions made

- **PageHero height**: 360px minimum, bg-image + green gradient overlay.
- **Timeline cards**: White card on off-white. Ghost chapter numbers, colored accent bars, dotted SVG connectors.
- **Section spacing**: 44px section, 36px block. Editorial feel, not corporate.
- **Font choice**: Lora (warmer, less formal serif) + DM Sans (geometric, classy sans).
- **Admin panel**: Supabase Auth only — no custom admin user table. Single admin role for all staff.
- **Newsletter verification**: Supabase Edge Function + Resend OTP. 6-digit code, 15-min expiry.
- **Staff Login link**: Footer bottom, intentionally faint (0.15 opacity white), reveals on hover.
- **Developer-only areas**: Home page layout, payment gateway config, navbar structure.

## Decisions still open

- Should the Home page get a Projects teaser section linking to `/projects`?
- Should `Publications` be split into sub-pages (`/publications/magazine` vs `/publications/books`)?
- Should the `Contribute` page's "Green Catalyst" section link to a dedicated page?
- Should the public pages read only the new content keys or support fallback to seeded legacy keys (`regd_no`, `mission`, `founded`)?
- Should project admin expose a `featured` toggle before switching the public Projects page to DB-backed data?
- Cloud storage for PDFs is connected in admin, but the public Publications page still reads hardcoded data.
