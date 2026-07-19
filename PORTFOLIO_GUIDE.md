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
│   └── links.ts                # Convenience re-export of personalInfo URLs
├── components/
│   ├── Navbar.tsx, Hero.tsx, About.tsx, Services.tsx, Portfolio.tsx,
│   │   Skills.tsx, Experience.tsx, Testimonials.tsx, HireMe.tsx,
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
  "subheadingRole": "Full-Stack Developer & API Specialist",
  "subheadingTagline": "Building scalable web solutions with 5+ years of expertise.",
  "ctaLabel": "Let's Build",
  "ctaTarget": "contact",
  "availabilityBadge": "Available for new opportunities"
}
```
The headline is plain text — `Hero.tsx` automatically colors the first letter of each word in accent blue.

### About
`about.heading` + `about.paragraphs[]` (array of strings, rendered as separate paragraphs). The photo comes from `personalInfo.avatar` and appears ONLY in this section by design.

### Services
`services[]` — each item: `{ icon, title, description, popular }`. `icon` is a string key resolved in `Services.tsx`'s `iconMap` (currently: `code`, `plug`, `sitemap`, `cart-shopping`, `robot`, `database`). Set `popular: true` to show the "POPULAR" badge.

### Projects (Featured Work)
`projects[]` — `{ title, description, screenshot?, link?, linkText?, status, technologies? }`. `screenshot` defaults to `/projects/placeholder.svg`; replace with a real screenshot path once available.

### Skills
`skills.heading`, `skills.intro`, then `skills.technical` (grouped by category → array of `{name, logo}`) and `skills.apiIntegrations`. Unchanged structure from before.

### Experience
`experience[]` — unchanged structure (`title`, `company`, `period`, `location`, `type`, `achievements[]`), rendered as a vertical timeline.

### Testimonials
`testimonials[]` — `{ name, country, countryFlag, rating, review, verified }`. **The three entries currently in the file are placeholder/sample content** (James Whitfield, Lucas van der Berg, Amara Okafor) — replace them with real client reviews when available. `countryFlag` is a plain unicode flag emoji.

### Hire Me
`hireMe` holds only copy (`heading`, `subheading`, `reasonsHeading`, `reasons[]`, `ctaHeading`, `fiverr.label/note`, `upwork.label/note`) — the actual Fiverr/Upwork URLs come from `personalInfo.fiverr`/`personalInfo.upwork`.

### Contact
`contact.formTitle/formDescription/messageTitle` plus `contact.whyHireMeHeading` and `contact.whyHireMe[]` (the "Quick Response / Built to Your Needs / Share Your Project Brief" list). Address/email/phone come from `personalInfo`.

The contact form includes an optional file attachment (nodemailer sends it as a native email attachment, max 5MB, pdf/doc/docx/png/jpg only) and a simple math captcha with a hidden honeypot field for bot filtering — both are re-validated server-side in `src/app/api/contact/route.ts`.

### Navigation
`navigation[]` — nav labels shown in the navbar; each is scrolled to a section whose `id` is the lowercased, hyphenated version of the label (e.g. "Hire Me" → `#hire-me`).

## Removed
Education & Certifications has been removed entirely per the current design brief (data, types, and section).

## Known Gaps / Future Enhancements
- **Skills mini-game**: the reference site's interactive "shuffle & arrange icons" game was intentionally skipped for this pass — the skills section itself (grouped icon grid) is fully implemented.
- **Project screenshots**: all four project cards currently use a shared placeholder graphic (`public/projects/placeholder.svg`) since no real screenshots exist yet.

## Troubleshooting
- **JSON syntax errors**: validate `portfolio.json` before saving — missing commas/quotes will break the build.
- **TypeScript errors after editing JSON**: check `src/types/portfolio.ts` — every field referenced by a component must be present in both the JSON and the matching interface.
- **Images**: paths should start with `/` and point into `public/`.
