# Dynamic Portfolio Guide

## Overview
The portfolio is driven entirely by `src/data/portfolio.json`. All content can be updated by editing that file — no code changes needed. Each top-level key maps to one section component in `src/components/`.

## File Structure
```
src/
├── data/
│   └── portfolio.json          # All content lives here
├── types/
│   └── portfolio.ts            # TypeScript interfaces matching portfolio.json
├── lib/
│   ├── links.ts                # Convenience re-export of personalInfo URLs
│   └── scroll.ts               # Shared smooth-scroll helper + navbar offset
├── components/
│   ├── Navbar.tsx, Hero.tsx, About.tsx, Services.tsx, Portfolio.tsx,
│   │   Skills.tsx, HireMe.tsx, GitHubContributions.tsx,
│   │   Contact.tsx, Footer.tsx, WhatsAppButton.tsx
│   ├── icons/BrandIcons.tsx     # Fiverr/Upwork inline SVG logomarks
│   └── ui/SectionHeading.tsx, Card.tsx
└── app/
    ├── page.tsx                 # Composes all section components in order
    └── api/contact/route.ts     # Contact form handler (nodemailer)
```

## Editing Content

All external links (GitHub, LinkedIn, Fiverr, Upwork, resume, WhatsApp) live in `personalInfo` — that's the single place to update them; `src/lib/links.ts` just re-exports them for components.

### Hero
```json
"hero": {
  "headline": "Build. Integrate. Automate. Deliver.",
  "subheadingName": "Muhammad Sami",
  "subheadingRole": "AI Software Engineer",
  "subheadingTagline": "I build production systems with Laravel and Next.js, ...",
  "ctaLabel": "Contact Me",
  "ctaTarget": "contact",
  "resumeCtaLabel": "Download Resume",
  "availabilityBadge": "Available for new opportunities"
}
```
Hero stats come from `professionalSummary.stats` (`yearsExperience` is shown with a `+` suffix; the other two are shown as written).
The headline is plain text — `Hero.tsx` automatically colors the first letter of each word in accent blue.

### About
`about.heading` + `about.paragraphs[]` (array of strings, rendered as separate paragraphs). The photo comes from `personalInfo.avatar` and appears ONLY in this section by design.

### Services
`services[]` — each item: `{ icon, title, description, popular }`. `icon` is a string key resolved in `Services.tsx`'s `iconMap` (currently: `code`, `plug`, `sitemap`, `cart-shopping`, `robot`, `database`). Set `popular: true` to show the "POPULAR" badge.

### Projects (Featured Work)
`projects[]` — `{ title, description, screenshot?, link?, linkText?, githubLink?, status, technologies?, featured? }`. The homepage shows only `featured: true` projects (in array order); `/projects` shows all of them. `githubLink` adds a GitHub button next to the main link. `screenshot` defaults to `/projects/placeholder.svg`; replace with a real screenshot path once available.

### Skills
`skills.heading`, `skills.intro`, then `skills.technical` (grouped by category → array of `{name, logo}`; each key becomes a tab, in object order) and `skills.apiIntegrations` (always the last tab). If a logo URL fails to load, the tile falls back to the first letter of the name.

### Work With Me
`hireMe` (rendered by `HireMe.tsx`, section id `#work-with-me`) holds only copy: `label`, `heading`, `subheading`, `resumeLabel`, `emailLabel`, `freelanceLabel`, `fiverrLabel`, `upworkLabel`. The resume, email, Fiverr and Upwork URLs come from `personalInfo`.

### Contact
`contact.formTitle/formDescription/messageTitle` plus `contact.whyHireMeHeading` and `contact.whyHireMe[]` (the "Quick Response / Built to Your Needs / Share Your Project Brief" list). Address/email/phone come from `personalInfo`.

The contact form includes an optional file attachment (nodemailer sends it as a native email attachment, max 5MB, pdf/doc/docx/png/jpg only) and a simple math captcha with a hidden honeypot field for bot filtering — both are re-validated server-side in `src/app/api/contact/route.ts`.

### Navigation
`navigation[]` — nav labels shown in the navbar; each is scrolled to a section whose `id` is the lowercased, hyphenated version of the label (e.g. "Work With Me" → `#work-with-me`). Scrolling goes through `scrollToSection()` in `src/lib/scroll.ts`.

## Removed
- Education & Certifications has been removed entirely per the current design brief (data, types, and section).
- Testimonials have been removed (they were sample content).
- The Experience section is not rendered (it lives in the resume). `experience[]` is still kept in `portfolio.json` for reference.

## Known Gaps / Future Enhancements
- **Skills mini-game**: the reference site's interactive "shuffle & arrange icons" game was intentionally skipped for this pass — the skills section itself (grouped icon grid) is fully implemented.
- **Project screenshots**: projects without a real screenshot use the shared placeholder graphic (`public/projects/placeholder.svg`).

## Troubleshooting
- **JSON syntax errors**: validate `portfolio.json` before saving — missing commas/quotes will break the build.
- **TypeScript errors after editing JSON**: check `src/types/portfolio.ts` — every field referenced by a component must be present in both the JSON and the matching interface.
- **Images**: paths should start with `/` and point into `public/`.
