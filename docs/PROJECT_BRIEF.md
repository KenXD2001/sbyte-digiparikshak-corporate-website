# Digi Parikshak — Corporate Website: Project Brief & Creative Direction

Stages 1–2 (Discovery + Creative Direction), completed before implementation.

## 1. Verified company facts (source: previous site in git history, commit `230f0a4`)

Used because they are the company's own published facts, not invented copy:

| Fact | Value |
|---|---|
| Brand | Digi Parikshak — "Examination Management Solutions" |
| Legal entity | Securebyte Cyber Solutions Private Limited |
| Position | End-to-end examination management, registration → result processing, for government, private and corporate clients, across India |
| Products | Digi OMR, Digi Verse, Digi OSM, Digi Dashboard, AI Question Creation, Biometric Verification |
| Delivery modes | Online, Offline, Hybrid |
| Lifecycle | Pre-examination, During examination, Post-examination, Ancillary services |
| Sectors | Schools; Colleges & Universities; Coaching & Training Institutes; Recruitment & Campus Hiring; Employee Training & Certification; Skill & Licensing Assessment |
| Contact | info@digiparikshak.com · +91 7488051388 · +91 9835005697 |
| Offices | Registered: Office No 224, Suncity Business Tower, Golf Course Rd, Sector 54, Gurugram 122002. Office: AltF, Suncity Success Tower, Golf Course Ext. Rd, Sector 65, Gurugram 122101 |
| Domain | https://digiparikshak.com |
| Brand blue | `#246AF4` (logo artwork, restored from git history to `public/logos/`) |

**Not verified anywhere — therefore NOT used on the site:** founding year/history,
client names, statistics, testimonials, case-study outcomes, certifications,
accreditations, awards, leadership names/photos, pricing. The company must
supply these before they appear. No page depends on them.

## 2. Audience analysis (priority order)

1. **Institutions & exam bodies** (universities, boards, government/corporate
   testing programmes) — buyers. Journey: understand lifecycle coverage →
   pick delivery mode/product → request demo / talk to team.
2. **Schools, coaching institutes, employers, licensing bodies** — sector
   buyers. Journey: recognise their segment → relevant offer → enquiry.
3. **Candidates/students** — secondary. Journey: find their exam/product,
   get oriented. Kept light; the product is B2B.
4. **Partners/evaluators** — credibility scan: entity, offices, contactability.

## 3. Reference analysis (principles extracted, nothing copied)

| Reference | Take (principle) | Leave |
|---|---|---|
| Pearson (Professional Assessments) | Lifecycle framing ("every stage"); segment by audience; FAQ that answers buying questions; one clear contact CTA | Scale claims/stats, mega-menu sprawl |
| British Council (Exams) | Task-led entry ("what would you like to do"), plain language, segment-first navigation | Volume of destinations |
| Cambridge English | Qualification/pathway clarity; educators vs learners split in copy | Heritage claims (not ours to borrow) |
| Stripe | Typography-led hero, disciplined grid, restrained colour | Gradient washes, product-dashboard imagery |
| Linear | Spacing precision, hairline structure, calm hierarchy | Dark theme, glow effects |
| Vercel | Layout precision, technical credibility, responsive discipline | Monospace-cyber styling |

## 4. Creative direction

**Modern institutional + premium editorial.** One memorable subject-matter
device: **the examination record itself** — answer-sheet grids, ruled
hairlines, and the lifecycle sequence — instead of generic SaaS decoration.
Imagery: real examination/classroom photography with a consistent treatment
(cool, desaturated-blue duotone pass via CSS overlay), no stock handshakes.

- **Type:** Manrope (headings + UI, tightened tracking) — humanist, institutional,
  not Inter-by-default. Source Serif 4 reserved for editorial pull-quotes.
- **Colour:** brand blue `#246AF4` anchored on the logo; deep navy `#122751`
  for the single dark band/footer; paper white, mist `#F5F8FD`, hairline
  `#DFE7F2`. One hue family; no gradients-as-decoration.
- **Layout:** left-aligned, 1240px container, editorial splits and index-rows
  (services/sectors as ruled lists, not card grids), numbered markers only
  where content truly is a sequence (the exam lifecycle).
- **Motion:** one scroll-reveal primitive, hover states, an OMR "scan" line in
  the hero. Everything honours `prefers-reduced-motion`.

Rejected: ui-ux-pro-max's generated suggestion (liquid-glass, black/gold,
Cormorant) — conflicts with the brand blue, the no-glassmorphism rule, and
institutional trust.

## 5. Sitemap & page objectives

| Route | Audience | Objective | Primary CTA |
|---|---|---|---|
| `/` | All buyers | Establish what Digi Parikshak does + lifecycle + modes | Request a demo |
| `/about` | Evaluators, institutions | Who/what the company is, mission, entity, offices | Talk to the team |
| `/solutions` | Institutions, exam bodies | Map delivery modes × lifecycle stages | Request a demo |
| `/solutions/[online\|offline\|hybrid-exams]` | Buyers choosing a mode | Mode-specific fit, process, enquiry | Request a demo |
| `/solutions/[pre\|during\|post-examination]` | Operations buyers | Stage-specific scope | Talk to an expert |
| `/products` | Buyers evaluating modules | Digi suite overview | Request a demo |
| `/products/[slug]` (6) | Evaluators | What it does, who for, how it fits the lifecycle | Request a demo |
| `/sectors` | Segment buyers | Recognise your sector, relevant offer | Request a demo |
| `/process` | Operations buyers | End-to-end lifecycle, step by step | Talk to an expert |
| `/faq` | All | Answer buying questions honestly | Contact |
| `/contact` | All | Enquiry (general) | Send enquiry |
| `/request-demo` | Ready buyers | Book a walkthrough | Request demo |
| `/privacy`, `/terms` | All | Legal minimum | — |

## 6. Motion, a11y, SEO, performance commitments

Semantic landmarks, skip link, visible focus, 44px targets, AA contrast,
native `<details>` FAQ, labelled forms with server validation + live-region
feedback, unique titles/descriptions, sitemap/robots/OG, `next/image` with
reserved dimensions, no animation/layout/animation libraries (CSS + one
IntersectionObserver hook only).
