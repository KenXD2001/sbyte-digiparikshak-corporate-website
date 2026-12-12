# Implementation Plan

Ground rules honoured: content audit first (`company-content-summary.md` is the single source of truth),
light theme only, blue primary, nothing invented (excluded items documented in `content-gaps.md`).

## Information architecture (from verified content, not a template)

| Route | Purpose | Source sections |
|---|---|---|
| `/` | Positioning, capabilities, delivery modes, evaluation, product/solution grids, engagement process, integrity, CTA | §1, §5–8, §13–15 |
| `/products` + `/products/[slug]` (8) | Core exam products with detail pages + security-suite list | §5.1, §5.2, §6, §13 |
| `/solutions` + `/solutions/[slug]` (6) | Schools, universities/colleges, coaching, government & PSU, corporate, recruitment & campus hiring | §9–12 |
| `/services` | Ancillary/operational services + workforce | §5.3, §13 |
| `/about` | Overview, capabilities, mission/vision/principles, two directors | §1–4, §17 |
| `/partner` | Four partnership routes + process, on one page | §19 |
| `/careers` | Published openings (2024-era listing, flagged for confirmation) | §25 |
| `/faq` | Searchable/filterable FAQ from the source FAQ set | §24 |
| `/contact` | Verified contact block + email-composing enquiry form | §22–23 |

Deliberately **not** built: blog (3 posts from 2024, stale — flagged), case studies / client logos /
testimonials (unverifiable), certifications (unevidenced), privacy policy (does not exist — flagged),
per-product pages for the 9 thin security products (listed briefly instead of padding).

## Stack decisions (ponytail: fewest deps that do the job)

- Next.js 16.5.1 (App Router, RSC by default) + React 19 + TypeScript strict.
- Tailwind CSS v4 (`@theme` tokens from the prescribed palette) — no config file bloat.
- Motion (`motion` pkg) for reveals/tabs/accordion; Lenis for smooth scroll (reduced-motion aware).
  **GSAP skipped**: no scroll-driven sequences exist that Motion/CSS cannot do — adding it would be
  stack decoration. Revisit only if a genuinely complex timeline is designed.
- lucide-react icons only; CSS-built illustrative consoles instead of stock photos or fake screenshots
  (labelled "Illustrative workspace" in every visual).
- Forms: Zod validation + native controls (no react-hook-form dependency needed at this size);
  submit composes a prefilled email — **no fake backend** (see content-gaps A5).
- Fonts: Inter via `next/font/google` (self-hosted, swap). Manrope/Geist considered — Inter wins on
  tabular figures and single-family simplicity (see design-system.md).
- Radix/shadcn **skipped**: our interactive primitives (tabs, accordion, mobile nav) are small and
  built accessibly by hand (aria tabs pattern, button+region accordion). Add Radix only if a Dialog/
  Select-class component is genuinely needed.
- SEO: per-page metadata, sitemap (host-relative — no domain invented, gap A14), robots allow-all,
  semantic headings, alt text. OG/Twitter cards use text metadata until a social asset is supplied.

## Component map

`components/`: Header (client nav state), Footer, SmoothScroll (Lenis), Reveal (Motion),
SectionHeading, PageHero, CtaBand, ConsoleVisual (8 workflow variants), DeliveryModes (tabs client),
FaqList (search/filter/accordion client), ContactForm (client). `lib/content.ts` = all copy/data.

## Imagery

- Real assets used: official logo (mark cropped from the supplied stacked lockup; footer/about use
  mark + HTML wordmark for crispness), two director portraits from the company's own site.
- Everything else: CSS consoles + icons. No remote hotlinks, no stock, no invented screenshots.

## Naming normalisation (source conflicts B5)

Canonical product names: Digi OMR, Digi OSM, AI Question Paper Generator, Biometric Verification,
Online Examination Platform, LAN/PXE Offline CBT, Hybrid Test Delivery, AI Proctoring & Secure Browser.
Security suite uses the dedicated-page names (SecureVision, DigiProtect, DigiLive, DigiSecure,
FaceGuard, ClearVision, CoreSight, PathGuard, EnerGo).

## QA checklist (Phase 10, executed after build)

typecheck · lint · production build · route crawl (all links resolve) · console-error check ·
mobile/tablet/desktop layout spot-checks via rendered HTML + responsive classes · reduced-motion
paths present · images load (local assets only) · no horizontal overflow classes.

## Phase 10 refinement (browser audit — see docs/visual-audit.md, docs/refinement-report.md)

Complete browser audit of all 23 routes (CDP device emulation 375–1920px, Lighthouse, interaction
tests) found 14 issues; all fixed:
- Explicit `grid-cols-1` bases on 43 grids — bare implicit-`auto` tracks caused a real 768px
  horizontal overflow on `/` (798px scroll width) and the same latent risk elsewhere.
- Proctoring console variant rebuilt (stacked tile + 2-col review rows) — text was clipping.
- Lighthouse accessibility 89 → 100: numeral contrast (primary-300→500), valid `ol>li` nesting
  (×4 lists), logo accessible-name fix, FAQ h2, mobile-menu Escape, 44px touch targets.
- Polish: `text-balance` headings, breadcrumbs + alternating composition on product/solution
  detail pages, branded 404, generated OG image (`app/opengraph-image.tsx`), per-role careers copy.
Re-verified post-fix: lint/typecheck/build clean; CDP overflow probe clean on all 23 routes at
768px and representative routes at 375/390/1024/1280/1920; interactions re-tested; 0 console errors.
