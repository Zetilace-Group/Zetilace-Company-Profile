# Zetilace — Company Profile Website

Official company profile website for **Zetilace**.

> _From First Logic to Infinite Scale._

Zetilace weaves first-principles engineering into resilient software, applied AI, and scalable digital infrastructure. This repository contains the source for the Zetilace flagship single-page profile site.

## Overview

The site presents Zetilace's identity, philosophy, ecosystem, and engineering principles in a calm, editorial, and minimal interface inspired by the brand's "algorithmic craft meets zetta-scale architecture" direction.

### Key Features

- **Single-page company profile** with anchored navigation (Philosophy, Ecosystem, Principles, Contact).
- **Bilingual content (EN / ID)** with a language switcher (preference persisted locally).
- **Light / dark mode** aligned with the Zetilace brand palette and logo variants.
- **Responsive layout** for mobile, tablet, and desktop.
- **Brand-consistent visual system**: warm editorial palette, serif/sans/mono typography, hairline borders, and restrained motion.
- **Contact CTA** with copy-to-clipboard email action and mailto fallback.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Fonts:** `next/font` (Instrument Serif, Plus Jakarta Sans, JetBrains Mono)
- **Linting:** ESLint

## Project Structure

```text
.
├── AI_AGENT/
│   └── SPEC.md              # Brand & website specification / design system
├── app/
│   ├── globals.css          # Global styles and design tokens
│   ├── layout.tsx           # Root layout, metadata, font configuration
│   └── page.tsx             # Main single-page site
├── public/                  # Brand assets (logos and static files)
├── next.config.ts           # Next.js configuration
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint checks |

> **Note:** On platforms without native Turbopack bindings (e.g., some Android/ARM64 environments), use `npm run build -- --webpack`.

## Brand & Content Reference

The source of truth for brand direction, copy, and visual rules is documented in:

- [`AI_AGENT/SPEC.md`](./AI_AGENT/SPEC.md)

When updating the site, keep changes aligned with the defined palette, typography, tone, and component direction.

## Brand Assets

Logo assets are stored in [`public/`](./public/). Use the appropriate variant for the active theme/background:

- Light background: `logo-with-latter-light-transparent.png`
- Dark background: `logo-with-latter-dark-transparent.png`

## Deployment

This is a standard Next.js application and can be deployed on any platform that supports Node.js/Next.js (e.g., Vercel, a VPS, or a containerized environment).

Build for production:

```bash
npm run build
npm run start
```

## Contact

- Website: [zetilace.com](https://zetilace.com)
- Email: [hello@zetilace.com](mailto:hello@zetilace.com)
- GitHub: [github.com/zetilace](https://github.com/zetilace)
- LinkedIn: [linkedin.com/company/zetilace](https://linkedin.com/company/zetilace)
- Instagram: [@zetilace](https://instagram.com/zetilace)

## License

Copyright © 2026 Zetilace. All rights reserved.

This repository and its brand assets are proprietary to Zetilace unless stated otherwise.
