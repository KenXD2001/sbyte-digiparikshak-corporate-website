# Phase 10 — Complete Website Visual Audit

Independent browser audit of the running production build (Next.js, localhost:3100), conducted before
refinement fixes. Method + tooling limits recorded at the end; findings prioritised P1 (broken/usability) →
P2 (accessibility) → P3 (polish).

## Scope

- **Routes inspected (23):** `/`, `/products`, all 8 product details (online-examinations, lan-pxe-cbt,
  hybrid-test, ai-proctoring, digi-omr, digi-osm, ai-question-paper-generator, biometric-verification),
  `/solutions`, all 6 solution details (schools, universities-colleges, coaching-test-prep,
  government-psu, corporate, recruitment-campus-hiring), `/services`, `/about`, `/partner`, `/careers`,
  `/faq`, `/contact`. Plus sitemap coverage check.
- **Viewports:** 375, 390, 768, 1024*, 1280*, 1440, 1920 (*1024/1280 via CDP emulation spot-probes;
  1366 not separately captured — the 1440 captures bracket it; see Limitations).
- **Screenshots:** 65 headless-Edge captures (all routes @1440; 14 representative routes @375/768/1920
  tall-window) + 12 mobile-viewport captures + CDP-emulated screenshots. (Edge `--window-size` proved
  unreliable for exact CSS widths, so layout measurements were taken with Chrome DevTools Protocol
  device emulation instead — see Limitations.)
- **Automated:** Lighthouse on `/` (Accessibility 89, Best Practices 100, SEO 100) with node-level
  failure detail; per-route DOM metrics (overflow, h1 count, heading skips, broken images, console
  errors) via browser tool on all 23 routes.
- **Interactions exercised:** desktop nav, mobile menu (open/close/Escape), delivery-mode tabs,
  FAQ accordion + search/filter, contact form validation, internal links (54+ crawled).

## Findings

### P1 — Functional / responsive defects

| ID | Issue | Evidence | Fix |
|---|---|---|---|
| V-01 | **Horizontal overflow at 768px on `/`** (document scrollWidth 798 > 768). Root cause: two-column sections used a bare `grid` whose implicit single track is `auto` (max-content sized); grid items containing `max-w-3xl` headings and the proctoring console blew the track past the container. Same latent pattern existed in 13 other grids (products/solutions details, services, about, contact, partner, footer, consoles). | CDP emulation: `/ @768 overflow=true scrollW=798 offenders=34`; chain analysis traced 778px-wide grid items in the integrity section. Clean at 375/390/1440/1920. | Added explicit `grid-cols-1` base to every grid lacking one (43 grids across 14 files). |
| V-02 | **Proctoring console text clipped** in half-width containers (product page @1440, home integrity). Right “Session review” column (~210px) wrapped labels to 3 lines and clipped values (“Pa…”, “Fla…”); footnote collided with the console footer strip. | Screenshot `p-proctor__1440x1440.png`. | Restructured variant: video tile on top, review rows in a 2-column grid below, shorter labels (“Audio check”, “Extra person”), footnote full-width. |

### P2 — Accessibility defects

| ID | Issue | Evidence | Fix |
|---|---|---|---|
| V-03 | Step numerals `text-primary-300` (#93C5FD) fail contrast (Lighthouse `color-contrast`, 4 nodes on home; same class in product workflow, services workflow, about capabilities, partner steps). | Lighthouse JSON node detail. | Changed to `text-primary-500` (#3B82F6, large-text safe). |
| V-04 | Invalid list nesting `ol > div > li` in 4 step lists (home, product workflow, services workflow, partner steps) — Lighthouse `list` + `listitem` failures; screen readers mis-announce. | Lighthouse JSON. | Restructured to `li > Reveal > div`. |
| V-05 | Logo link accessible-name mismatch (Lighthouse `label-content-name-mismatch`): `aria-label="Digi Parikshak — home"` vs visible two-line wordmark. | Lighthouse JSON (header; footer had same pattern). | Removed `aria-label` in Header + Footer; visible text is the accessible name. |
| V-06 | FAQ page heading skip: h1 → h3 accordion items with no h2 (DOM metric skip=1 on `/faq` only). | Per-route heading audit. | Added sr-only `<h2>` in `FaqList`. |
| V-07 | Mobile menu did not respond to Escape (focus remained trapped in open menu state). | Browser interaction test: after Escape dispatch, menu still open. | Escape closes menu and returns focus to toggle button. |
| V-08 | Touch targets < 44px: footer nav/social/bottom links (~20px), header nav links (~36px), inline CTAs (“Express interest” 24px, “Apply now” 20px), contact phone/email links (~20px). Inline prose links exempt; the rest fixed. | Per-route tap-target metric (27–37 sub-36px elements/page, sampled). | `min-h-11`/`min-h-10` + `inline-flex` on header nav, footer links, social links, and standalone CTA links; contact phone/email as 44px rows. |

### P3 — Visual / UX polish

| ID | Issue | Evidence | Fix |
|---|---|---|---|
| V-09 | Heading orphans: “scale” alone on hero line 4 @1920; “secured.” alone in Services PageHero @1440. | Screenshots `home__1920`, `services__1440`. | `text-balance` on hero h1, PageHero h1, SectionHeading h2, CtaBand h2, 404 h1. |
| V-10 | Product/solution detail pages were the same template with titles swapped (visual always left; needs always left). | Screenshot comparison. | Alternate `lg:order` composition by data index (visual/features swap on products; needs/capabilities swap on solutions); breadcrumbs added via PageHero `crumbs`. |
| V-11 | No breadcrumbs anywhere — orientation on detail pages relied on eyebrow text only. | Audit. | Breadcrumb nav (Home / Products / name; Home / Solutions / name) with `aria-current`. |
| V-12 | Default unstyled Next.js 404. | Route check. | Branded light `app/not-found.tsx` (logo-consistent, CTAs home/products). |
| V-13 | `summary_large_image` Twitter/OG cards referenced no image (none existed). | Metadata audit. | Generated `app/opengraph-image.tsx` (1200×630, built-in `next/og`, verified stats only). |
| V-14 | Careers cards repeated one identical filler paragraph ×4. | Screenshot `careers__1440`. | Per-role focus line (role-name-derived, no invented duties/claims). |

### Verified healthy (no change needed)
- Single h1 and zero heading skips (except V-06) on all 23 routes; zero horizontal overflow at
  375/390/1440/1920; zero broken images; zero console errors on all routes; Lighthouse SEO 100 /
  Best Practices 100; form validation, tabs, accordion, mobile menu, smooth scroll all functional;
  light-only blue system consistent; team photos + logo render correctly at all sizes.

## Tooling limitations (honest)

- The in-app browser tool has **no viewport-resize/emulation control** (catalogue search: none).
  Its tab ran at ~1000 CSS px. True 375/390/768/1024/1440/1920 layout verification therefore used
  Chrome DevTools Protocol (`Emulation.setDeviceMetricsOverride`) via a throwaway Node script —
  real layout/layout-viewport emulation, screenshots included.
- Headless Edge `--window-size` screenshots misrepresented CSS widths (apparent clipping at 375 that
  CDP proved false) — discarded as evidence; retained only where CDP agreed.
- 1366px and 1280px were spot-probed via CDP metrics rather than full-page screenshots; 1440px
  screenshots bracket the laptop range. Mobile-menu/Escape/form tests ran in the 1000px browser tab
  (menu breakpoint <1024, so the mobile nav was reachable and exercised).
- Lighthouse was run on `/` (node-level detail extracted); other pages were covered by DOM metrics +
  contrast fixes applied globally by class.

## Post-fix verification (second browser QA)

After implementing V-01…V-14 the production build was re-audited: lint/typecheck/build clean;
CDP overflow probe **0 offenders on all 23 routes @768px** and on 6 representative routes at
375/390/1024/1280/1920; Lighthouse `/` = **Accessibility 100 / SEO 100 / Best Practices 100,
zero failures** (was 89 with 4 failure classes); mobile-menu Escape closes + refocuses toggle;
tabs, FAQ accordion, form validation (4 alerts), breadcrumbs, branded 404 all re-tested working;
all routes + `/opengraph-image` return 200; zero console errors (except the intentional 404
document response on the not-found probe). Screenshots re-inspected: home @768/@1920, proctoring
product (fixed console + flipped layout), government solution (flipped columns + breadcrumbs).
