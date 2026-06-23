# Paryavaran Mitra Website Content Audit

Audit date: 2026-05-16

Compared:
- Original NGO website: https://paryavaranmitra.org.in/
- Redesigned website: https://paryavaran-mitra-website.vercel.app/
- Local React/Vite codebase in this repository

## Executive Summary

The redesign preserves a stronger modern visual system, but the original website contains deeper institutional content that should be migrated carefully. The most important missing or incomplete items are credibility details, contact/support pathways, original donation instructions, publication/magazine specifics, internship facts, and separate pages for several thrust-area and international-engagement records.

The local code already contains substantial migrated content for thrust areas, projects, leadership, publications, donations, and careers. The first implementation pass updated high-priority content while preserving the current UI structure and design system.

## Missing Pages / Navigation From Original

Original navigation items that are absent or consolidated in the redesign:

- History
- Organisation Structure
- Trustees
- Director
- Advisors
- Contributors / Team
- Environmental Public Hearing as a standalone page
- Awareness Program as a standalone page
- Climate Change Lecture Series as a standalone page
- School Awareness Program
- Advocacy
- Enviro Paralegal Training as a standalone page
- Teacher Training Program
- Capacity Building Workshop
- Networking
- Sustainable Development Goals - SDG
- Clean Development Mechanism - CDM
- Participation in UNFCCC
- Magazine as a separate top-level page
- Media
- Contact Us
- Support Us
- Individual project pages:
  - LOCAL to GLOBAL
  - SAMVAAD
  - Green Catalyst
  - Role of International Carbon Markets in India
  - UK-India Collaborative Research Project
  - Industry Rollback, COVID-19, and Environmental Situation

## Content Mismatches / Gaps

- The original site prominently lists registration and tax credibility details: Reg. No. E/20934/Ahmedabad, IT PAN AACTP8594L, 80G certificate, 12AA, and GuideStar No. 690. The redesign had some of this in the footer but needed stronger accuracy and contact linkage.
- The original donation page includes direct bank transfer details: Account No. 919010029077212, A/C Name Paryavaran Mitra, IFSC UTIB0002998, Axis Bank Thaltej Branch, and donation query contacts. These were not fully present in the redesign donation flow.
- The original support page lists non-monetary support options: volunteer, share skills, communicate environmental issues, share research, write articles, and contribute to the magazine. The redesign had a broader contribute page but not these specific pathways.
- The original internship page states the program has run for 15 years and hosted around 143 students in 10 years from 23 universities and over 5 countries. The redesign used placeholder-style intern stories and lacked these facts.
- The original magazine page describes Paryavaran Mitra as a bi-monthly publication, completed 227 issues, and reaching around 1400 subscribers. The redesign used a generic monthly/mock archive.
- The original publications page has richer descriptions for books/toolkits, including millets, environmental law, panchayat guidance, public hearing, global warming, environmental justice, informal recyclers, and plastic waste management.
- The original thrust-area pages include detailed archival records. Much of this is already consolidated in `/about/thrust-areas`, but standalone discoverability is weaker.
- The original website has social links in the header/footer. The redesign footer needed explicit social links.
- The original has Contact Us as a standalone route/form. The redesign currently relies on footer contact and forms embedded in donation/career pages.
- The original homepage includes gallery/media and contact form sections. The redesign currently has no dedicated media/gallery page.

## Credibility Elements

Present but improved:
- Registration details in footer
- UNFCCC observer and ECOSOC status
- Leadership/team preview
- Publications page
- Donation page

Still recommended:
- Add a dedicated `/contact` page with address, phone, email, social links, and inquiry form.
- Add an organisation structure section/page.
- Expand `/about/team` into trustees, director, advisors, contributors, and staff groupings.
- Add a media/gallery archive route.
- Add project detail pages for each project card.
- Replace placeholder publication covers with migrated original images/PDF links.

## Prioritized Improvements

1. High priority: Donation, contact, registration, support, internship, publication, and SEO text accuracy.
2. High priority: Add `/contact` and `/support-us` aliases or route redirects to avoid broken expectations from original navigation.
3. Medium priority: Add detail pages or anchored routes for each major thrust area and project.
4. Medium priority: Expand team into trustees/director/advisors/contributors using original content and images.
5. Medium priority: Add media/gallery page and archive image structure.
6. Low priority: Add downloadable PDF links, old magazine archive pagination, and Gujarati titles once source assets are migrated.

## Implemented In This Pass

- Updated footer contact email, phone numbers, social links, registration positioning, and legal copy.
- Added direct bank donation details and original donation contact details to the Donate page.
- Updated donation impact language to match environmental education, publication, and public-hearing support.
- Added Support Us pathways to the Contribute page.
- Replaced internship placeholder content with original-program facts and real internship context.
- Rebuilt the Publications page data with cleaned publication descriptions and original magazine facts.
- Updated global SEO title, description, and keywords in `index.html`.

## Suggested File-Level Next Changes

- `src/App.jsx`: add `/contact`, `/support-us`, and project detail routes if route count is acceptable.
- `src/components/Navbar/Navbar.jsx`: consider adding Contact or Support links if navigation can expand without layout disruption.
- `src/pages/about/Team.jsx`: split data into trustees, director, advisors, contributors/team.
- `src/pages/about/ThrustAreas.jsx`: add standalone route aliases or deep-link cards for original thrust pages.
- `src/pages/Projects.jsx` and `src/data/projects.js`: add slugs, detail bodies, and project-detail rendering.
- `src/pages/Publications.jsx`: replace placeholder covers with original thumbnails/PDF URLs after asset migration.
- `public/`: add original publication covers, magazine PDF thumbnails, gallery images, and donation QR image.

## Content Migration Suggestions

- Use the original website as the source for institutional facts, counts, names, legal details, and programme history.
- Avoid dumping long tables into primary pages; keep current design by using expandable archives, cards, and filters.
- Preserve Gujarati publication titles where possible after confirming font rendering and encoding.
- Store project/publication/team content in data files first, then connect to Supabase once admin CRUD workflows are finalized.
- Keep original PDF links or migrate PDFs to Supabase Storage with stable slugs.
