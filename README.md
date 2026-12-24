# SNA Guides Foundation — Landing Page

> *Building pathways for brighter futures.*

Official website for **SNA Guides Foundation**, supporting junior high (JHS 1–3) and senior high school (SHS) students in Ghana through a structured three-year student development, STEM & Green School, mentorship, and career guidance pathway.

## Tech Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 8**
- **Plain CSS** with custom properties (brand palette, Montserrat typography, `prefers-reduced-motion` support)
- Zero external UI, routing, state, or form dependencies

## Getting Started

```bash
npm install
npm run dev
```

Build & lint checks:

```bash
npm run build
npm run lint
```

## Project Structure

```text
public/
├── sna_guides_logos/     # Official brand logo variants and favicon
├── outreach_pictures/    # Outreach & classroom photography
├── gallery/              # Additional gallery photos (future)
└── team/                 # Team member portraits (future)
src/
├── App.tsx               # Root layout and #volunteer hash view switching
├── data/content.ts       # Centralized copy, photo slots, and TODO placeholders
├── styles/global.css     # Brand tokens, layout, and motion styles
└── components/
    ├── Navbar.tsx        # Sticky nav with dark-section logo switching & mobile drawer
    ├── PathLine.tsx      # Scroll-drawn S-pathway SVG
    ├── WaveDivider.tsx
    ├── Footer.tsx
    ├── ui/               # Button, Container, Icon, Logo, Reveal, SectionHeading
    └── sections/         # Hero, HowItWorks, Programmes, OurWork, UpcomingTabs, VolunteerPage, CTA
```

## Updating Content & Photos

- **Copy & links:** Edit [src/data/content.ts](src/data/content.ts). Search for `TODO` to replace placeholder email, social links, or location details.
- **Outreach photos:** Drop images into `public/outreach_pictures/` and add entries to `ourWorkContent.photos` or update `outreachMediaSlots` in [src/data/content.ts](src/data/content.ts).
- **Volunteer form endpoint:** Replace the `TODO` in [src/components/sections/VolunteerPage.tsx](src/components/sections/VolunteerPage.tsx) to post submissions to your backend or form service.

## Deployment (Vercel)

This repository includes [vercel.json](vercel.json) preconfigured for Vite (`npm run build` -> `dist`).

- **GitHub auto-deploy:** Import `smforson1/sna-landing-page` in [vercel.com/new](https://vercel.com/new) — every push to `main` automatically deploys to production.
- **CLI deploy:** Run `vercel --prod` after signing in with `vercel login`.
