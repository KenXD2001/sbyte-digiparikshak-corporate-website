# Design System — Sbyte Digiparikshak (Light theme only)

## Principles

- Light theme only. No dark mode, no toggle, no full-bleed black/dark-navy sections or cards.
- Blue is the primary brand colour (matches the official logo's blue). Navy is for text/headings on white.
- Trust through restraint: hairline borders, soft shadows, generous whitespace, one accent colour.
- Product-workflow surfaces (built illustrative consoles) instead of stock photography.

## Colour tokens (Tailwind v4 `@theme`)

Primary (blue): 50 `#EFF6FF`, 100 `#DBEAFE`, 200 `#BFDBFE`, 300 `#93C5FD`, 400 `#60A5FA`,
500 `#3B82F6`, 600 `#2563EB`, 700 `#1D5FD1`, 800 `#174EA6`, 900 `#153B75`, 950 `#102A56`.

Neutrals: bg `#FFFFFF`, surface `#F8FAFC`, surface-2 `#F1F5F9`, ink `#0F172A`, ink-2 `#334155`,
muted `#475569`, faint `#64748B`, border `#E2E8F0`, border-soft `#F1F5F9`.

Semantic (sparingly, never decorative primaries): success `#15803D` on `#F0FDF4`,
warning `#B45309` on `#FFFBEB`, danger `#B91C1C` on `#FEF2F2` — used only inside workflow/status UI.

Contrast: body text `#334155`/`#475569` on white ≥ 7:1/4.5:1+; primary buttons `#2563EB` bg with white
text (4.83:1); links `#1D5FD1` on white. Focus ring: 2px `#2563EB` outline offset 2px.

## Typography

Font evaluated: **Inter** (chosen — variable, excellent tabular figures for stats/tables, wide script
support), Manrope (display alt — good but less tabular), Geist (needs extra package, less proven for
long-form). **Inter only**, via `next/font/google` (self-hosted by Next, no layout shift):
headings 600/700 tracking −0.02em; body 400/500 16–17px, line-height 1.65; labels 12px uppercase
tracking 0.08em blue-700 semibold; stats tabular-nums. Fluid scale via Tailwind sizes:
hero `text-4xl→text-6xl`, section `text-3xl→text-4xl`, card `text-lg→xl`.

## Layout & spacing

Container `max-w-7xl` (80rem) with `px-5→px-8`; section padding `py-16→py-24`; 4pt spacing scale;
hero/section hairline dividers (`border-slate-200`); alternating white / `#F8FAFC` section backgrounds
only. Radius: cards `rounded-xl` (12px), consoles `rounded-2xl`, pills `rounded-full`; shadows soft
(`shadow-sm` + custom `0 8px 30px rgb(15 23 42 / 0.06)` on consoles). No floating decorative blobs.

## Components

- **Header:** white, hairline bottom border, sticky; logo mark + wordmark; nav: Products, Solutions,
  Services, About, Partner, FAQ; right: phone (xl) + "Request a demo" button; mobile menu (accessible,
  aria-expanded, focus-visible).
- **Buttons:** primary blue-600 → hover blue-700, `rounded-lg`, medium weight; secondary white/bordered.
- **Consoles (product visuals):** white window chrome (traffic dots), slate-50 panes, blue accents,
  labelled "Illustrative workspace" where the surface is a representation.
- **Numbered chapters:** `01 — DELIVERY` eyebrow + hairline, Linear-derived rhythm.
- **Cards:** white, 1px border, icon in blue-50 rounded square, hover border-blue-300 + padding-safe lift.
- **FAQ:** native `<details>`-style accordion built on button + region (Motion height animation,
  reduced-motion safe), keyboard accessible.
- **Forms:** white inputs, slate-200 borders, blue focus ring, inline error text (`role=alert`),
  required markers, honeypot not needed for mailto composition.

## Motion

Motion for React (`motion` package): fade/rise reveals (`whileInView`, once), staggered card grids,
tab content crossfades, accordion height. CSS transitions for hover states. Lenis smooth scroll
(disabled under `prefers-reduced-motion`, anchors handled via `scrollTo` with offset).
GSAP **not** used: no scroll-driven sequences in this site justify it (Motion+CSS cover every
interaction; documented decision). All animation: transform/opacity only, content visible without JS
(`initial={false}`-safe patterns / server-rendered text), `useReducedMotion` respected.

## Responsive

Breakpoints sm 640 / md 768 / lg 1024 / xl 1280. Hero stacks <lg; consoles full-width; grids
1→2→3 cols; tables/workflow steps wrap to vertical lists. Touch targets ≥44px. No horizontal scroll
(overflow-x guarded on body).

## Accessibility (WCAG 2.2 AA target)

Semantic landmarks (header/main/footer/nav), one `h1` per page, skip-to-content link, visible focus,
aria labels on icon buttons/nav toggle, alt text on logo/team photos (decorative marked appropriately),
`prefers-reduced-motion` support in CSS + Motion + Lenis, colour never sole indicator (status chips
have text labels).
