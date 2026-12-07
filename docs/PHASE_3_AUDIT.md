# Phase 3 Audit — Digi Parikshak Corporate Website

Method: read `docs/PROJECT_BRIEF.md`, `DESIGN.md`, `src/lib/site.ts` and all
routes; ran the production build; inspected every route in the browser
(headings, images, overflow, target sizes measured programmatically at
desktop width; 390px verified via embedded iframe; Lighthouse;
form end-to-end tests from Phase 2 re-verified by code inspection).

Baseline measurements: build ✅ 28 pages · lint ✅ · `npm audit` 0 vulns ·
Lighthouse home A11y/BP/SEO 100/100/100 · 26/26 routes HTTP 200.

## Findings

### Critical

| # | Page/component | Problem | Why it matters | Fix |
|---|---|---|---|---|
| C1 | CTA band (`ui.tsx` `CtaBand`), every page using it | Primary button renders **white text on white background** — invisible label. Verified in screenshot. Cause: `btnPrimary` (`text-white`) + appended `bg-white text-navy` — conflicting utilities, white wins. | The main conversion action on 8+ pages is unreadable. | Explicit button classes in `CtaBand`; never compose conflicting text colours. |
| C2 | Mobile nav (`Header.tsx`) | Native `<details>` menu **stays open after client-side navigation** (verified: `details.open === true` on the destination page). Next.js soft navigation keeps the layout mounted. | Menu panel covers the new page on mobile; users must know to close it. | Small client `MobileNav`: state + close on `usePathname` change + Escape. |

### High

| # | Page/component | Problem | Why it matters | Fix |
|---|---|---|---|---|
| H1 | Product/solution detail pages (`DetailLayout`) | Page ends after "What is covered" — **no closing CTA, no related links**. | Dead end at the exact moment of highest intent; no path to sibling products/solutions except global nav/footer. | Add related-items section (same-kind siblings) + `CtaBand`. |
| H2 | All hub/detail imagery | Same photos reused up to 4× (`exam-writing.jpg`: hero, offline, Digi OMR, recruitment sector). Raw `<img>` loads full 1600w files (130–300 KB) at every display size. | Repetition reads as template filler; wasted bytes hurt LCP on detail pages. | Download 4–6 additional distinct exam photos, reassign; switch all `<img>` to `next/image` with `sizes`. |
| H3 | Hero, mobile (≤640px) | OMR sheet overlays ~72% of the hero photo width, hiding the photograph. | First impression on phones loses the human imagery. | Stack sheet below photo on mobile; overlay from `sm:` up. |
| H4 | `next.config.ts` | No security headers. | Missing baseline protections (MIME sniffing, clickjacking, referrer leakage). | Add `headers()`: XCTO, Referrer-Policy, X-Frame-Options, Permissions-Policy. |

### Medium

| # | Page/component | Problem | Why it matters | Fix |
|---|---|---|---|---|
| M1 | Subpage heroes (`PageHero`) | H1 at `clamp(2.1rem,4vw,3.2rem)` wraps to 3 lines on sector/process pages; oversized vs body scale. | Pushes content down; feels like a landing page, not institutional pages. | Reduce to `clamp(1.85rem,3.2vw,2.6rem)`. |
| M2 | Solutions hub | Alternating full-width rows identical in rhythm to Products hub and home featured section. | Pages blur together; mechanical feel. | Modes become compact rows with thumbnail; stages stay index rows. |
| M3 | Sectors page | Six identical blocks, each ending in the same solid CTA button; no in-page navigation for a long page. | Repetition fatigue; anchor-jumping requires full scroll. | Add jump-chip nav under hero; demote per-sector CTA to text link. |
| M4 | Footer | First phone number renders a trailing "·" separator at line end; footer/breadcrumb links measure 20–25px tall. | Visual glitch; below 24px WCAG target-size (AA) minimum on touch. | Fix phone markup; add vertical padding to footer + breadcrumb links. |
| M5 | Mobile menu | No call/email shortcuts (header phone link is `xl:` only). | Mobile conversion friction — the primary contact number is unreachable from the header. | Add Call / Email actions in mobile menu. |
| M6 | `/faq` | No `FAQPage` structured data despite genuinely matching content. | Missed SERP eligibility; content already exists. | Add JSON-LD from the same `faqs` data. |
| M7 | Social sharing | `twitter-image` route missing (falls back to OG, but explicit is better). | Inconsistent cards on X/Twitter embeds. | Add `twitter-image.tsx` re-exporting the OG generator. |

### Low

| # | Page/component | Problem | Why it matters | Fix |
|---|---|---|---|---|
| L1 | `OmrSheet` | Dead class `border-line-strong` (token does not exist) alongside arbitrary border colour. | Dead code misleads maintainers. | Remove; keep the arbitrary value (or tokenise). |
| L2 | `PageHero` breadcrumb | Separator "/" in `text-line` (#DFE7F2) is effectively invisible on mist. | Breadcrumb hierarchy unclear at a glance. | Use `text-muted/60`. |
| L3 | `Reveal` | `rootMargin: -8%` bottom delays reveal for elements sitting at the fold (About image captured mid-fade). | Content can look washed-out on load. | Reduce to threshold 0.08, no negative bottom margin. |
| L4 | Scan animation | Animates `top` (layout) rather than `transform`. | Minor perf cost on one 3px element. | Acceptable as-is; documented, no change (element is composited cheaply at this size). |

## Verified good (do not churn)

Heading hierarchy (exactly one H1 per page, ordered), no broken images,
no horizontal overflow at 390px/1000px/desktop, alt text coverage,
form validation UX (Phase 2), reduced-motion handling, semantic landmarks,
sitemap/robots, canonical domain consistency.

## Not audited as defects

- Repeated *structure* on detail pages is intentional (maintainable template);
  the fix is related-links + CTA + distinct imagery, not bespoke layouts.
- No fake metrics/testimonials added — trust signals limited to verifiable
  facts (legal entity, offices, direct phone/email).
