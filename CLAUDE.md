# Paryavaran Mitra — Website Redevelopment

A modern React + Vite redevelopment of [paryavaranmitra.org.in](https://paryavaranmitra.org.in/), a Gujarat-based environmental NGO working on ecological justice, education, and policy since 1997.

## Tech Stack

- **React 19** + **Vite 7** (SWC)
- **React Router v6** for routing
- **GSAP 3** + ScrollTrigger for horizontal scroll animations (Timeline)
- **Tailwind CSS v4** (imported via `@import "tailwindcss"` in index.css, utility-first as fallback)
- **Lucide React** for icons
- **Google Fonts**: `Lora` (serif) + `DM Sans` (sans-serif)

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

## File Structure

```
src/
  components/
    Hero/           — Home hero slideshow (full-height, 3-image)
    PageHero/       — Shared page header for all non-home pages
    Timeline/       — GSAP horizontal story scroll (home page)
    Navbar/         — Sticky top nav
    Footer/         — Site footer
    WhyNow/         — "Why Now" section (home)
    ThrustAreasPreview/ — Work areas grid (home)
    ImpactNumbers/  — Impact stat counters (home)
    AboutPreview/   — About snippet (home)
    TeamCarousel/   — Leadership team carousel
    PersonModal/    — Bio modal for team members
    Work/           — Work section component
    Projects/       — Projects listing
    ProcessFlow/    — Process illustration
    PolicyTimeline/ — Policy events timeline
    ThrustTOC/      — Thrust areas table of contents
    ContextBox/     — Contextual info box
    InfoButton/     — Floating info/help button
    donate/         — Donation card, form, event donation sub-components
  pages/
    Home.jsx        — Hero + WhyNow + Timeline + ThrustAreasPreview + ImpactNumbers
    About.jsx       — About overview (uses PageHero)
    about/
      ThrustAreas.jsx — Detailed thrust areas
      Team.jsx        — Full team page
      VisionValues.jsx — Vision, mission, values
    Contribute.jsx  — Contribute overview with open roles modal (uses PageHero)
    FullTime.jsx    — Full-time careers (uses PageHero)
    PartTime.jsx    — Part-time careers (uses PageHero)
    Internship.jsx  — Internship program (uses PageHero)
    Donate.jsx      — Donation page with impact tiers (uses PageHero)
    Publications.jsx — Magazine archive + books (uses PageHero)
```

## Key Patterns

### PageHero
All non-home pages use `<PageHero>` for their header area. Props:
- `eyebrow` — small uppercase label above title
- `title` — main h1
- `subtitle` — italic serif text below title
- `bgImage` — optional URL; defaults to solid green gradient
- `align` — `"center"` (default) | `"left"`
- `children` — optional JSX (buttons, feature badges, credentials)

### Routing
Defined in `src/App.jsx`:
- `/` → Home
- `/about` → About (+ sub-routes `/about/vision`, `/about/thrust-areas`, `/about/team`)
- `/contribute` → Contribute (+ `/contribute/full-time`, `/contribute/part-time`, `/contribute/internships`)
- `/publications` → Publications
- `/donate` → Donate

### GSAP Horizontal Scroll (Timeline)
`src/components/Timeline/` implements a pinned horizontal GSAP scroll that tells the founding story of the NGO in 5 chapters. The section is pinned while the track slides horizontally. Each chapter card links to `/about` on the last card.

## Development

```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run preview # Preview production build
```
