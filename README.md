# 4sight Digital

Company website for **4sight Digital** built with Next.js — a single-page marketing site with service, portfolio, pricing, testimonial, and contact sections.

## Sections

- Hero and navigation
- Services
- Portfolio highlights
- Pricing
- Testimonials
- "Why choose us" and contact

## Tech stack

Next.js 16 · React 19 · TypeScript · PostCSS (see `postcss.config.mjs`)

Originally generated with Google AI Studio (`name: ai-studio-applet` in `package.json`, `metadata.json` at the root), then developed as a regular Next.js app.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run clean`.

Copy `.env.example` to `.env.local` if your deployment needs environment variables, and never commit real secrets.

## Project structure

```
app/                App Router pages and layout
components/
  sections/         Hero, Services, Portfolio, Pricing, Testimonials, Contact, ...
  layout/           Navbar and shared layout pieces
hooks/              Custom React hooks (e.g. use-mobile)
lib/                Shared utilities
metadata.json       App metadata from the AI Studio template
```

## License

Private project — all rights reserved.
