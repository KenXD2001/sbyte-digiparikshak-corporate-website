# Phase 3 Changelog — what changed and why

Findings: `docs/PHASE_3_AUDIT.md`. Implemented in the brief's pass order.

## Pass A — Critical fixes

- **C1 CTA band invisible button** (`src/components/ui.tsx`): conflicting
  `text-white` (from `btnPrimary`) vs `text-navy` left the primary CTA with
  white text on white. Now explicit classes; verified readable in screenshots.
- **C2 Mobile menu stayed open after navigation** (`src/components/Header.tsx`,
  new `src/components/MobileNav.tsx`): `<details>` can't detect Next.js soft
  navigation (layout stays mounted). Replaced with a small client island:
  closes on route change (render-time state adjustment), Escape, has
  `aria-expanded`/`aria-controls`, and Call/Email actions (finding M5).
  Verified in-browser: after navigating, panel removed, `aria-expanded=false`.
- **H3 Hero OMR sheet on mobile**: sheet overlaid ~72% of the photo at 390px.
  Now stacked below the photo on mobile, overlay from `sm:` up. Verified at
  390px (embedded iframe): photo fully visible, no horizontal overflow.
- **M4 Footer**: removed dangling "·" after first phone number; footer and
  breadcrumb links given vertical padding / `min-h-8` (were 20–25px tall).

## Pass B — High-impact refinements

- **H1 Detail pages were dead ends**: `DetailLayout` now ends with a
  "Related products/solutions" index section (same-kind siblings) and the
  CTA band. Affects all 12 product/solution detail pages.
- **H2 Imagery**: downloaded/inspected 8 candidate photos; kept 5
  (lecture-hall, library-study, team-laptops, pen-writing, home-laptop),
  rejected 3 off-brand shots. Reassigned in `src/lib/site.ts` so no page
  repeats a photo within itself (`classroom.jpg` was actually a library
  aisle → reassigned to AI Question Creation, renamed `library-aisle.jpg`).
  All raw `<img>` replaced with `next/image` + `sizes` (responsive WebP/AVIF).
- **H4 Security headers** (`next.config.ts`): XCTO `nosniff`,
  `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`,
  HSTS; `poweredByHeader: false`. Verified with `curl -I`.
- **M1 Page hero scale**: H1 reduced to `clamp(1.85rem,3.2vw,2.6rem)`;
  breadcrumb separator now visible (`text-muted/50`).
- **M6/M7 SEO**: `FAQPage` JSON-LD on `/faq` (generated from the same `faqs`
  data); `twitter-image.tsx` added.
- **L1/L3**: removed dead `border-line-strong` class; reveal threshold
  relaxed (0.08, no negative bottom margin) so fold-edge images don't sit
  washed-out.

## Pass C — Page-specific

- **Solutions hub** (M2): delivery modes are now thumbnail index rows —
  visually distinct from the Products hub's alternating editorial rows.
- **Sectors** (M3): jump-chip navigation under the hero; per-sector solid
  CTA buttons demoted to text links (×6 repetition removed).
- **About/Process/FAQ/Contact**: no structural change needed (verified);
  FAQ gained structured data (above).

## Pass D — Conversion/content

- Every detail page: hero CTA → related items → closing CTA band (visible
  label). Mobile menu: Call/Email one tap away. Solutions row link shortened
  ("Details") after wrapping to three lines in QA screenshot.

## Pass E — Final polish

- Favicon/social: `twitter-image` route; headers verified live.
- `next/image` `sizes` tuned per placement (50vw heroes, 33vw thumbs).

## Intentionally unchanged

Scan-line animation still animates `top` (one 3px element; negligible cost —
documented in audit L4). No new dependencies. No invented content: all copy
changes are structural, not factual claims.

## QA results (actual, this pass)

| Check | Result |
|---|---|
| `npm run build` | ✅ 29 routes prerendered |
| `npm run lint` | ✅ clean (fixed one `set-state-in-effect` in MobileNav) |
| `npm audit` | ✅ 0 vulnerabilities |
| Route sweep | ✅ 24/24 routes HTTP 200 |
| Lighthouse `/sectors`, `/faq`, `/products/dashboard` | ✅ A11y 100 · BP 100 · SEO 100, zero failures (home was 100/100/100 in Phase 2) |
| Console errors | ✅ none on audited pages |
| Contact form | ✅ invalid → errors; valid → success; server logged `[form:logged-only]` payload |
| Mobile (390px iframe) | ✅ no overflow; hero photo visible; menu closes on navigation |
| Security headers | ✅ all five present; `X-Powered-By` removed |

Viewport note: the browser tooling has no device-size emulation; 390px was
verified via a sized iframe, desktop/tablet at native window widths. True
360px/1920px device checks were not possible in this environment.
