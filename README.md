# Digi Parikshak — Corporate Website

Corporate website for **Digi Parikshak** (Securebyte Cyber Solutions Private
Limited): end-to-end Examination Management Solutions — registration to result
processing — for government, private, and corporate clients.

Built from scratch. Strategy, reference analysis, sitemap and creative
direction: [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md). Design tokens:
[`DESIGN.md`](DESIGN.md) + `src/app/globals.css`.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons.
No animation/scroll libraries — CSS transitions + one IntersectionObserver
reveal hook, all honouring `prefers-reduced-motion`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Structure

- `src/lib/site.ts` — single source of truth: verified company facts, products,
  solutions, sectors, lifecycle, FAQs, navigation. Detail pages for products
  and solutions are generated from this data.
- `src/app/` — routes: home, about, solutions (+6 detail pages), products
  (+6 detail pages), sectors, process, faq, contact, request-demo, privacy,
  terms, 404, sitemap, robots, Open Graph image.
- Forms are Server Actions with server-side validation, honeypot, inline
  errors, and live-region feedback. Set `FORM_ENDPOINT_URL` (see
  `.env.example`) to deliver to a CRM/webhook; otherwise submissions are
  logged server-side.
- `public/logos/` — brand artwork restored from project history
  (`logo-only-default.png`, `logo-text-default.png`).
- `public/images/` — examination/classroom photography (Unsplash).

## Content rules

Only verified company facts are published. Client names, statistics,
testimonials, certifications, and history milestones must be supplied by the
company before they appear — see `docs/PROJECT_BRIEF.md` §1.
