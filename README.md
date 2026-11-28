# Digi Parikshak — Corporate Website

Corporate website for **Digi Parikshak**, a platform offering customised end-to-end Examination Management Solutions — from registration to result processing — for government, private, and corporate clients.

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router, Turbopack, Cache Components
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com) — CSS-first config with `@theme` brand tokens
- [Framer Motion](https://motion.dev) — animations, parallax, scroll-linked motion
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scrolling
- [Lucide React](https://lucide.dev) — icon set

## Brand & Theme

The primary palette is anchored on **`rgb(36, 106, 244)` = `#246AF4`**, defined as
Tailwind v4 theme tokens in `src/app/globals.css`:

| Token | Hex | RGB | On white |
|---|---|---|---|
| `primary-50` | `#F1F5FE` | `rgb(241, 245, 254)` | background only |
| `primary-100` | `#DEE9FC` | `rgb(222, 233, 252)` | background only
| `primary-200` | `#C5D9FC` | `rgb(197, 217, 252)` | background only
| `primary-300` | `#A0C1FE` | `rgb(160, 193, 254)` | backgrounds, dark text
| `primary-400` | `#6D9FFC` | `rgb(109, 159, 252)` | borders, glows
| **`primary-600`** | **`#246AF4`** | **`rgb(36, 106, 244)`** | **4.73:1 — AA body text**
| `primary-500` | `#4280F8` | `rgb(66, 128, 248)` | 3.70:1 — large text / UI
| `primary-700` | `#0850D7` | `rgb(8, 80, 215)` | 6.69:1 — AA body text
| `primary-800` | `#0D43AD` | `rgb(13, 67, 173)` | 8.67:1 — AA body text
| `primary-900` | `#173D86` | `rgb(23, 61, 134)` | 10.25:1 — AA body text
| `primary-950` | `#122751` | `rgb(18, 39, 81)` | 14.64:1 — AA body text

> **Light mode only.** The site ships a single light appearance — there is no
> dark theme and no `dark:` variant anywhere. Surfaces come from the semantic
> tokens below, never from the slate-900/950 steps, and white text only ever
> sits on a solid `primary-600` button or badge.

The ramp is generated in **OKLCH**, reusing Tailwind's proven blue lightness
progression with this brand hue, then gamut-clipped:

```bash
node scripts/generate-primary-palette.mjs
```

> The theme block uses `@theme static` so **every** step is emitted as a CSS
> variable even when no component references it yet — Tailwind v4 otherwise
> tree-shakes unused theme variables, which would leave gaps in the scale.

Usage: `bg-primary-600`, `text-primary-700`, `border-primary-200`,
`from-primary-50 via-white to-primary-50`, `shadow-primary-600/25`, and so on.

### Semantic surface tokens

`src/app/globals.css` maps semantic tokens onto the `:root` variables so
components never hard-code a slate step:

| Token | Class | Used for |
|---|---|---|
| `--surface-page` | `bg-page` | the page canvas |
| `--surface-subtle` | `bg-subtle` | banded section backgrounds |
| `--surface-muted` | `bg-muted` | insets, tracks, rails |
| `--surface-brand` | `bg-brand-soft` | brand-tinted bands |
| `--border-subtle` | `border-line` | default borders |
| `--border-strong` | `border-line-strong` | stronger borders (secondary buttons) |
| `--text-strong` | `text-strong` | headings |
| `--text-body` | `text-body` | body copy |
| `--text-muted` | `text-muted-text` | captions, eyebrows |
| `--text-faint` | `text-faint` | decorative / placeholder text |

Status colours are semantic aliases in `@theme static`: `danger-*` (was red),
`success-*` (was emerald), `warn-*` (was amber) — components never hard-code
the raw ramps. The single dark surface is `bg-primary-950` (the stats band);
no `slate-900/950` anywhere.

### Brand assets

`public/logos/` holds the brand files — `logo-text-default.png` (the stacked
mark + "digi parikshak" lockup used in the navbar and footer) and
`logo-only-default.png` (the mark alone, used as the favicon). Both are
transparent PNGs painted in `primary-600`. See `public/logos/README.md` for the
naming convention and how to drop in replacements. Asset paths live in
`src/lib/brand.ts`; the logo component is `src/components/layout/logo.tsx`.

## Typography

| Role | Family | Why |
|---|---|---|
| Headings | **Plus Jakarta Sans** | Geometric but approachable, variable 200–800, Latin-Extended coverage, reads premium without feeling young
| Body & UI | **Inter** | Screen-optimised, tall x-height, open apertures, the most-used web font of the last two years

Applied in `src/app/layout.tsx` via `next/font` (self-hosted, `display: swap`,
zero layout shift) and wired through Tailwind tokens in `globals.css`:

- `--font-sans` → Inter · `--font-display` → Plus Jakarta Sans
- `h1`–`h6` automatically use the display face with tightened tracking
  (`-0.032em` on `h1`, `-0.022em` elsewhere) and balanced wrapping
- Inter's signature glyph refinements (`cv02`, `cv03`, `cv04`, `cv11`) are on

## Site Architecture

The information architecture lives in **one file** — `src/data/navigation.json` —
and drives the mega menu, the footer, the sitemap, the search palette and every
page's metadata. Change an entry there and the whole site follows.

| Menu | Groups | Items |
|---|---|---|
| **Solutions** | Examination Delivery | Online Exams, Offline Exams, Hybrid Exams |
| | Examination Lifecycle | Pre-Examination, During Examination, Post-Examination, Ancillary Services |
| **Products** | Digi Suite | Digi OMR, Digi Verse, Digi OSM, Dashboard |
| | Intelligence & Security | AI Question Creation, Biometric Verification |
| **Sectors** | Education | Schools, Colleges & Universities, Coaching & Training Institutes |
| | Workforce & Enterprise | Recruitment & Campus Hiring, Employee Training & Certification, Skill & Licensing Assessment |
| **Company** | About | About Digi Parikshak, Mission & Vision, Leadership Team, Careers |
| | Resources | Case Studies, Blog, FAQs, Contact Us, Client Onboarding Form |

Plus one primary CTA — **Request Demo** → `/request-demo`.

Two conversion paths, kept deliberately separate:

| Path | Route | Purpose |
|---|---|---|
| **Request Demo** | `/request-demo` | Short form — name, organisation, modules of interest, preferred slot. The header CTA.
| **Client Onboarding Form** | `/onboarding` | Detailed form — candidate volume, delivery modes, timeline. For organisations that have already decided.
| **Contact** | `/company/contact` | General enquiries routed by topic, with direct channels alongside the form.

## Design system primitives

Reusable pieces live in `src/components/ui` and `src/components/layout`. New UI
should be built from these rather than re-styling Tailwind classes inline.

| Primitive | File | Purpose |
|---|---|---|
| `Button` / `ButtonLink` / `buttonClasses` | `ui/button.tsx` | One button recipe — three variants (primary, secondary, ghost), three sizes, optional arrow and loading state |
| `SectionHeading` | `ui/section-heading.tsx` | Eyebrow + title + description (+ optional side link), `light` / `onDark` tones |
| `PageHero` | `layout/page-hero.tsx` | The opening band of every authored page — breadcrumb, eyebrow, h1, description, CTAs |
| `MenuHub` | `layout/menu-hub.tsx` | Renders a menu landing page from `navigation.json` |
| `Breadcrumbs` / `BreadcrumbsFor` | `layout/breadcrumbs.tsx` | Shared trail with exactly one `aria-current` item |
| `FormField`, `fieldControl`, `choiceChip` | `ui/form-field.tsx` | Labelled inputs, selects, textareas and checkbox chips |
| `FormAlert`, `FormLiveStatus`, `FormSuccess`, `FormSubmit` | `ui/form-status.tsx` | Error summary that takes focus, live region, success panel, pending button |
| `PagePlaceholder` | `layout/page-placeholder.tsx` | Branded "content in progress" panel for unwritten routes |

Motion primitives (`ui/reveal`, `ui/stagger`, `ui/parallax`, `ui/text-reveal`,
`ui/magnetic`, `ui/count-up`, `ui/scroll-progress`, `ui/back-to-top`) all respect
`prefers-reduced-motion` and render their final state instantly when it is on.

### Server Components by default

Only components that hold state, effects or event handlers are Client
Components. The homepage sections, the hub pages, the placeholder renderer and
the legal pages are all Server Components that hydrate just the motion islands
they contain — this keeps the client bundle to the interactive layer only.
`process.env.NODE_ENV`, refs, and `useState` are what force a `"use client"`
boundary; `Reveal`, `Stagger` and `Parallax` are already split out as islands.

## Features

- **⌘K search palette** (`layout/search-dialog.tsx`) — real ARIA combobox
  dialog over every route in `navigation.json`: fuzzy ranking, arrow-key
  navigation, focus trap, ↑/↓/↵/Esc hints, empty-state with a contact route.
  Opens with ⌘K / Ctrl+K anywhere, from the header on desktop and from the
  drawer on mobile.
- **Mobile conversion bar** (`layout/mobile-cta-bar.tsx`) — pinned
  request-a-demo + call actions below the hero on phones, safe-area aware,
  hidden where the header CTA is always visible.
- **Menu hub pages** — `/solutions`, `/products`, `/sectors`, `/company` are
  rendered from the navigation data, so they can never drift out of sync with
  the mega menu.
- **Structured data** — `Organization`, `WebSite` and `BreadcrumbList` JSON-LD
  (`layout/json-ld.tsx`), serialised with `<` escaped so a value cannot break
  out of the script tag.
- **Branded Open Graph card** — `app/opengraph-image.tsx` + `twitter-image.tsx`
  generate a 1200×630 card at build time from the site config, so shared links
  no longer render as a bare URL.
- **Form delivery** — every public form goes through
  `src/lib/form-delivery.ts`. Set `FORM_ENDPOINT_URL` (see `.env.example`) and
  submissions POST to your CRM/webhook; until then they are written to a
  server log with a `logged-only` marker, so nothing is silently dropped.

## Forms

All four forms (demo request, onboarding, contact, newsletter) are Server
Actions validated on the server, so they work with JavaScript disabled. Each
one:

- validates against an allow-list rather than trusting the POST body,
- mirrors client-side messages inline with `aria-invalid` /
  `aria-describedby`,
- moves focus to a summary when a submission fails,
- announces results through a polite live region.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
npm start       # serve the production build
```

Optional — copy `.env.example` to `.env.local` and set `FORM_ENDPOINT_URL` to
receive form submissions.

## Project Structure

```
public/
└── logos/              # Brand assets — logo-text-default (lockup), logo-only-default (mark/favicon)
src/
├── app/
│   ├── layout.tsx          # Root layout — metadata, JSON-LD, providers, nav, footer
│   ├── page.tsx            # Homepage
│   ├── template.tsx        # Per-navigation page transitions
│   ├── global-error.tsx    # Root-layout error boundary (own <html>/<body>)
│   ├── opengraph-image.tsx # Branded 1200×630 social card
│   ├── twitter-image.tsx
│   ├── sitemap.ts          # Generated from the shared navigation data
│   ├── robots.ts
│   ├── actions/            # Shared Server Actions (newsletter)
│   ├── onboarding/         # Client onboarding form (Server Action)
│   ├── request-demo/       # Demo request form (Server Action)
│   ├── company/contact/    # Contact page + enquiry Server Action
│   ├── company/{about,faqs,case-studies}/
│   ├── legal/{privacy,terms,accessibility}/   # Authored legal documents
│   └── globals.css         # Tailwind v4 + primary theme tokens + base styles
├── components/
│   ├── layout/             # Navbar, Footer, Logo, forms, PageHero, MenuHub, search
│   ├── providers/          # SmoothScrollProvider (Lenis + Motion)
│   ├── sections/           # Homepage page sections
│   └── ui/                 # Design-system + motion primitives
├── data/
│   └── navigation.json     # Single source of truth for the whole IA
└── lib/
    ├── site.ts             # Typed site config, breadcrumbs, menus, navLinks()
    ├── legal.ts            # Privacy / terms / accessibility document content
    ├── forms.ts            # Shared server-side form validation
    ├── form-delivery.ts    # Endpoint-or-log delivery for every form
    ├── brand.ts            # Logo asset paths
    ├── copyright.ts        # Legal entity + current year
    ├── cx.ts               # Class-name joiner
    ├── placeholder-page.tsx# Shared placeholder renderer + metadata
    └── smooth-scroll.ts
```

## Legal

The platform is operated by **Securebyte Cyber Solutions Private Limited**.
The footer copyright line reads
`© {current year} Securebyte Cyber Solutions Private Limited. All rights reserved.`

The year is resolved once on the server in `src/lib/copyright.ts` — it is kept
out of the client bundle, and `new Date()` cannot run inside a prerendered
Server Component when Cache Components are enabled, so computing it at module
scope keeps every page statically prerendered while still reflecting the
current year on each deploy. The legal documents use the same technique for
their review date (`src/lib/legal.ts`).

Privacy, terms and the accessibility statement are authored in
`src/lib/legal.ts` and rendered through `components/layout/legal-doc.tsx`. They
are drafted to be honest rather than to shift every risk onto the visitor, and
should still be reviewed by your own counsel before launch.

## Motion System

| Primitive | Purpose |
|---|---|
| `ui/reveal` | Scroll-triggered fade + slide (respects reduced motion) |
| `ui/stagger` | Sequences children into view one after another |
| `ui/parallax` | Scroll-linked depth layer (transform only, subtle range) |
| `ui/text-reveal` | Word-by-word masked headline reveal |
| `ui/magnetic` | Cursor-following hover for primary CTAs |
| `ui/count-up` | Numbers that count up on first view (decimals supported) |
| `ui/scroll-progress` | Brand progress bar at the top of the viewport |
| `ui/back-to-top` | Floating scroll-to-top control |
| `ui/nav-icons` | Icon registry for navigation data + a `NavIcon` element helper |

### How smooth scrolling works

`SmoothScrollProvider` creates a Lenis instance with `autoRaf: false` and drives it
from Motion's own frame loop via `useAnimationFrame`. This keeps Lenis, every
`useScroll` value, and every parallax transform in sync on a single frame
pipeline. Lenis moves the native scroll position, so Motion's native scroll
timelines stay accurate.

Smooth scrolling is **disabled automatically** when the visitor prefers reduced
motion, and every animation primitive renders its final state instantly.

## Accessibility

- Skip-to-content link as the first focusable element
- `aria-current="page"` on active navigation items (not colour-only)
- Mega menus open on click or hover intent, close on `Escape` or an outside
  click, and expose `aria-expanded` / `aria-haspopup`
- **Arrow-key navigation**: ←/→ move between top-level menus, ↓ enters the
  panel, ↑/↓ walk its links, `Home`/`End` jump to the first/last menu, and
  `Escape` returns focus to the trigger
- Search palette is a real dialog: focus is trapped inside, the input is an
  ARIA combobox with `aria-activedescendant`, and focus returns to the trigger
  on close
- Mobile drawer is a modal dialog: focus moves in, `inert` is applied to page
  content, `Escape` closes it and returns focus to the trigger
- Breadcrumbs mark exactly one item as the current page
- Every form field has a real `<label>`; errors use `aria-invalid` +
  `aria-describedby`, a summary that takes focus, and a live region
- Count-up numbers are `aria-hidden` while animating and expose their final
  value once to assistive technology
- Marquees pause on hover **and** `focus-within`
- Visible focus rings on every interactive element, 44px minimum touch targets
- `scroll-padding-top` keeps anchored headings clear of the sticky header
- WCAG AA contrast on primary colours (base `primary-600` is 4.73:1 on white)
- `app/global-error.tsx` restores the brand shell if the root layout itself
  throws

## Build Plan

1. ✅ Scaffold — stack, layout shell, navbar/footer
2. ✅ Motion system — smooth scroll, parallax, reveals, transitions
3. ✅ Homepage — hero, marquee, services, process, why-us, CTA
4. ✅ Site architecture — mega-menu IA, footer site map, 37 routed pages
5. ✅ Conversion forms — client onboarding + request demo + contact, all Server Actions
6. ✅ Brand system — `primary` palette, `public/logos/` asset folder
7. ✅ Hub pages — solutions, products, sectors, company, rendered from the IA
8. ✅ FAQs, case studies, about — authored pages with full copy
9. ✅ Legal — privacy, terms, accessibility statement
10. ✅ Search — ⌘K palette + mobile conversion bar
11. ✅ Discoverability — JSON-LD, branded OG/Twitter cards
12. ⬜ Mission & Vision, Leadership Team, Careers — need real organisational content
13. ⬜ Product pages — Digi OMR, Digi Verse, Digi OSM, Dashboard (feature copy + screenshots)
14. ⬜ Solution pages — per-mode and lifecycle copy
15. ⬜ Sector pages — per-segment copy
16. ⬜ Blog, contact page address/map, real client logos and case-study references

## Placeholders to replace

- **Product/solution/sector descriptions** in `src/data/navigation.json` — these
  feed the hub pages, the mega menu and the search index, so they should be the
  first thing written
- **Social profile URLs** in `src/lib/site.ts` (currently the generic LinkedIn
  and X homepages, which is worse than no link)
- **Client logos** — `src/components/sections/trust-bar.tsx` renders segment
  wordmarks until real artwork is supplied
- **Testimonials** in `src/components/sections/testimonials.tsx` and **case
  studies** in `src/app/company/case-studies/page.tsx` are illustrative and
  marked as such — replace with approved references
- **Hero console figures** (`src/components/sections/hero.tsx`) — illustrative
  sample data
- **Stats band** (`src/components/sections/stats-band.tsx`) — illustrative
  sample data
- **`FORM_ENDPOINT_URL`** — unset, so submissions are logged rather than
  delivered
- Legal copy in `src/lib/legal.ts` — drafted, but needs your counsel's review

## Testing

There is no automated test suite yet (no test runner is configured). Before
shipping, run at least:

```bash
npm run build     # catches type, lint and prerender errors
npm run lint      # ESLint incl. jsx-a11y rules
npm start         # production-mode smoke test
```

Manual checks that matter for this site: keyboard-only pass through the header
and the search palette; `prefers-reduced-motion: reduce` end to end; the three
forms with JavaScript disabled; and a 390px-wide viewport for the mobile drawer
and conversion bar.
