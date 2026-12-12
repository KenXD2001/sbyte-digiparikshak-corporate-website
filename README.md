# Sbyte Digiparikshak — Corporate Website

Premium, light-theme corporate website for **Digi Parikshak** (a unit of Securebyte Cyber Solutions
Pvt. Ltd.) — a secure examination & assessment platform serving educational institutions, government
bodies and enterprises across India.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Light theme only,
blue-primary, accessible, responsive, statically generated.

## Quick start

```bash
npm install
cp .env.example .env   # required: HOST, PORT, MODE (no defaults — app refuses to start without them)
npm run dev            # http://localhost:3001
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start server (dev/production per `MODE` in `.env`) |
| `npm run build` | Production build |
| `npm run start` | Start server (dev/production per `MODE` in `.env`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |

## Environment

`.env` is git-ignored (template: `.env.example`) and must define `HOST`,
`PORT` and `MODE` (`dev`|`production`). There are no defaults or fallbacks in
code (`lib/env.ts` validates and throws loudly). `MODE` alone decides
dev vs production for both `npm run dev` and `npm run start`
(entry point: `server.mjs`, which loads `.env` before Next boots).

## Project structure

```
app/            Routes: /, /about, /products (+/[slug]), /solutions (+/[slug]),
                /services, /partner, /careers, /faq, /contact, sitemap, robots
components/     Header, Footer, Reveal, SectionHeading, PageHero, CtaBand,
                ConsoleVisual, DeliveryModes, FaqList, ContactForm, SmoothScroll
lib/content.ts  Single source of truth for all site copy/data
lib/env.ts      Validated HOST/PORT/MODE config (loud throw, no defaults)
server.mjs      App entry point: loads .env, validates, boots Next per MODE
public/         Official logo (mark + lockup) and director portraits
docs/           Research & engineering documentation (start here)
things_for_website/  Original crawl of digiparikshak.com (git-ignored research input)
```

## Documentation

- `docs/source-inventory.md` — every source file reviewed, extraction problems, failed URLs
- `docs/company-content-summary.md` — verified company content (the content source of truth)
- `docs/content-gaps.md` — missing/contradictory information & questions for the company
- `docs/reference-analysis.md` — analysis of the 7 approved reference sites
- `docs/design-system.md` — light-only blue design system
- `docs/implementation-plan.md` — IA, stack decisions, naming normalisation
- `docs/technical-documentation.md` — architecture, commands, known limitations

## Notable decisions

- **Nothing invented:** no client names, testimonials, certifications or metrics are published —
  the source material does not verify them (see `docs/content-gaps.md`).
- **Forms:** no backend is configured yet, so the contact form composes a prefilled email to
  info@digiparikshak.com instead of fake-submitting. Wire it to the approved endpoint when available.
- **Product visuals** are clearly-labelled illustrative workspaces built from documented
  capabilities — not fake screenshots or stock photos.
- **Production domain** for canonical/OG URLs must be confirmed and set as `metadataBase`
  in `app/layout.tsx` before launch.
