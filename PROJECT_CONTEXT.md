# Project Context — Paryavaran Mitra Website

_Last updated: 2026-05-12_

## What this is

A complete redevelopment of [paryavaranmitra.org.in](https://paryavaranmitra.org.in/) from scratch.  
The original site is outdated. The goal is a modern, minimal, story-driven website that extends the brand while feeling editorial and credible — not corporate or NGO-generic.

## What's been built

### Design system
- **Fonts**: `Lora` (serif, creative, warm, somewhat rounded) + `DM Sans` (sans, geometric, classy). Chosen specifically to be minimalist-proper, not funky, not stiff professional.
- **Color tokens** in `src/index.css`: deep greens, muted terracotta, off-white backgrounds, sand.
- **Spacing tokens**: `--spacing-section: 44px`, `--spacing-block: 36px`. Intentionally compact.

### Pages — completion status

| Page | Status | Notes |
|---|---|---|
| Home | Partial | Hero + WhyNow + Timeline + ThrustAreasPreview + ImpactNumbers. No projects section yet. |
| About (overview) | Complete | Uses PageHero. Has history, vision/mission, objectives, thrust list, leadership. |
| About / ThrustAreas | Built | Detailed thrust areas. Check if it uses PageHero — may need update. |
| About / Team | Built | Full team page with grid. Check if it uses PageHero. |
| About / VisionValues | Built | Check if it uses PageHero. |
| Contribute (overview) | Complete | Uses PageHero. Has open roles modal, donate teaser, Green Catalyst section. |
| Contribute / FullTime | Complete | Uses PageHero with career features. |
| Contribute / PartTime | Complete | Uses PageHero with career features. |
| Contribute / Internship | Complete | Uses PageHero with career features. |
| Donate | Complete | Uses PageHero. Impact tier cards + donation form (simulated gateway). |
| Publications | Complete | Uses PageHero. Magazine archive with year/month filter, books grid. |
| Projects | Not started | Mentioned in original site. Needs design + build. |

### Components
- `PageHero` — shared header for all non-home pages. Created to unify page entry experience.
- `Timeline` — redesigned: 5-chapter horizontal GSAP scroll, story card format with chapter numbers, accent bars, dotted connectors, CTA on last card to `/about`.
- All other components: functional but may have inconsistent spacing or old font references.

## What still needs work

### High priority
- [ ] **About sub-pages** (`ThrustAreas`, `Team`, `VisionValues`) — check if they have their own non-standard headers and apply PageHero to each.
- [ ] **Projects page** — not yet created. Needs a design pass and build.
- [ ] **Navbar** — not reviewed in recent session. May need font/spacing updates.
- [ ] **Footer** — not reviewed. May need updates.
- [ ] **WhyNow section** (home) — not reviewed in recent session. May look plain.

### Medium priority
- [ ] **ThrustAreasPreview** (home) — review for padding/font consistency.
- [ ] **ImpactNumbers** (home) — review for design consistency.
- [ ] **Career pages** — `CareerPages.css` uses hard-coded `#1a472a` colors instead of `var(--green-deep)`. Should align with design tokens.
- [ ] **Form styling** — Career page forms use their own input styles. Should be unified with Donate form styles.
- [ ] **Hero slider** (home) — works but text could be improved for first-impression impact.
- [ ] **Mobile responsiveness** — multiple pages need mobile testing.

### Low priority
- [ ] Replace all Unsplash placeholder images with real NGO photography.
- [ ] Replace placeholder team photos (currently empty `photoUrl: ""`) with real images.
- [ ] Publications magazine covers — currently placeholder images.
- [ ] Real payment gateway integration (currently simulated).
- [ ] Replace mock staff testimonial data with real people/content.

## Design decisions made

- **PageHero height**: 360px minimum, with bg-image + green gradient overlay. Compact but substantial.
- **Timeline cards**: White card on off-white background. Ghost chapter numbers, colored accent bars per chapter, dotted SVG connectors. Last card links to /about.
- **Section spacing**: Reduced from 60px to 44px (section), 48px to 36px (block). Felt more editorial, less corporate.
- **Font choice rationale**: Lora over Playfair Display because Playfair is more editorial/magazine; Lora is warmer and less formal while still being proper. DM Sans over Inter because DM Sans has more geometric personality without being casual.
- **Contribute hero**: Replaced separate `<section>` with `PageHero` + children for the "Explore Open Roles" button.
- **Career pages**: Glass card pattern removed. PageHero replaces the career-intro section, feature badges moved into PageHero children.

## Decisions still open

- Should the Home page get a "Our Work" section linking to key thrust areas? (Currently ThrustAreasPreview exists but may feel thin.)
- Publications: Should the magazine archive be its own sub-page (`/publications/magazine`) separate from books?
- Should there be a `/projects` route? What does it show — completed projects with impact stories?
- Should the `Contribute` page's "Green Catalyst" section link to a dedicated `/green-catalyst` page?

## External dependencies worth knowing

- All placeholder images come from Unsplash with `?auto=format&fit=crop&w=1920` URLs — these are real images but not the NGO's own content.
- Google Fonts loads `Lora` + `DM Sans` via preload in `index.html`.
- GSAP is used only for the Timeline horizontal scroll. No other GSAP usage currently.
- `react-intersection-observer` is in dependencies but usage should be verified.
