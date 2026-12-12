# Content Gaps, Contradictions and Questions for Company Confirmation

Nothing below was invented to fill a gap. Items marked **Blocker** should be resolved before launch;
items marked **Website handling** describe how the new site treats the gap until the company answers.

## A. Missing information

| # | Gap | Evidence | Website handling |
|---|---|---|---|
| A1 | **Blocker** — Certifications (names, numbers, scope, logos, validity). About page has placeholder text + garbled "ISOCMMICERT-In". | `about-us.md` | No certification claims/logos published. Certification section omitted entirely. |
| A2 | **Blocker** — Named clients & case studies. None exist; "Case Studies" nav URL 404s; homepage logos Logo1–6 uncaptioned. | `index.md`, `INDEX.md` | No client names/logos/testimonials published. |
| A3 | Testimonial authenticity/attribution. 5 homepage quotes, generic roles, no organisations, stock-style portraits. | `index.md` | Excluded from site pending written confirmation + attribution. |
| A4 | Founding year/history. Only "Since 2016" (partnerships line) and "8+ years" (2026 − 2016 = 10). | `our-products.md`, `index.md` | Site uses the repeated published figures (8+ years etc.) without a founding year. |
| A5 | Backend/CRM for forms. Old endpoints: Google Apps Script, `save-email.php`, JotForm, per-page POST forms; one form carries an in-source "connect this form before publishing" note. | `index.md`, `form.md`, `examination-centre-partners.md` | Contact/partnership forms compose a prefilled email to info@digiparikshak.com (no fake "submitted" state). Wire to approved endpoint when provided. |
| A6 | Privacy policy (404). Partnership form links to it; page does not exist. | `INDEX.md`, `institutional-business.md` | No privacy page published; consent text on forms does not link to a dead page. Company must supply one before collecting form data at scale. |
| A7 | Careers contact/apply channel other than JotForm; form asks for address, expected CTC, resume upload. Opening currency unconfirmed. | `careers.md`, `formPage/form.md` | Openings listed as published; applications directed to email (info@) until a form endpoint is approved. |
| A8 | Product screenshots/interface assets. None provided; all imagery is remote generic illustration. | corpus-wide | Site uses clearly-illustrative CSS-built console mockups labelled as illustrative, built only from verified capabilities. |
| A9 | Training & certification catalogue (courses, certifying bodies, fees, schedule). | `training-certifications.md` | One cautious service mention ("training & certification assessments"); no course/certification promises. |
| A10 | Security-suite specs (SecureVision, DigiProtect, CoreSight, DigiSecure, PathGuard, EnerGo, DigiLive, ClearVision, FaceGuard): capacity, pricing, exam linkage. | dedicated pages | Listed briefly as surveillance/security products with source-level descriptions only; no specifications invented. |
| A11 | "OEMS" expansion/certification for workforce. | `ancillary-services.md` | Term omitted from site; "trained, police-verified workforce options" kept only where stated... (police-verified also only in that sentence — see Q5). |
| A12 | Biometric brochure referenced for "<60 sec" figure. | `bio.md` | Figure kept as stated operating parameter with source page attribution in docs; site copy softened to workflow description. |
| A13 | OSM counters (12,840 scanned / 9,624 evaluated / 99.8% QC), recruitment dashboard numbers, AI-QP "70–80% time saving", OMR "10,000+ sheets/day" — per-page UI/claim figures, no substantiation. | `OSM.md`, `recruitment.md`, `digiaiqp.md`, `index.md` | None published as company results. Workflow capabilities published instead. |
| A14 | Official domain for the new site / canonical host. Crawl source is digiparikshak.com; no instruction in material. | `INDEX.md` | No canonical/metadataBase domain hardcoded; relative URLs + sitemap generated without invented host until confirmed. |
| A15 | Pricing, plans, SLAs, support responsiveness commitments. Explicitly scope-based per FAQ. | `digi_faqs.md` | "Pricing depends on scope — request a proposal" copy used; no numbers. |
| A16 | Leadership beyond the two directors; team size; advisory board. | `our-team.md` | Only the two named directors published. |
| A17 | Legal registrations (GST, CIN, DPIIT etc.), awards. | corpus-wide | Nothing published. |
| A18 | Accessibility statement, data-retention specifics ("agreed per project"). | `digi_faqs.md`, `about-us.md` | Site states data handling is agreed per project; no retention promises invented. |

## B. Contradictions / conflicts in source material

| # | Conflict | Sources | Resolution used on site |
|---|---|---|---|
| B1 | "End-to-end examination ERP" (homepage education card) vs "not a full school ERP" / "not a complete university ERP" (solution pages). | `index.md` vs `schools.md`, `colleges.md` | Later, more specific statements win: examination-focused platform, not a full ERP. |
| B2 | Support availability: Mon–Fri 9:30–18:00 IST (contact page) vs "round-the-clock"/"24/7" support claims (older service pages). | `contact.md` vs `private-exams-management.md`, `ProtecView.md` | Published helpdesk hours used; 24/7 claims not repeated. |
| B3 | Age: "8+ years" vs "since 2016" (would be 10 years in 2026). | `index.md` vs `our-products.md` | "8+ years" used (repeated on 3+ pages); no founding year stated. |
| B4 | Vision wording differs: About-page vision vs blog vision. | `about-us.md` vs `blog1.md` | About-page mission/vision used; blog version recorded in summary. |
| B5 | Product naming/aliases: SecureVision = "Digi Verse" (nav) and "Dashboard"; ProtecView = DigiProtect; LiveView = DigiLive; seQRView = DigiSecure; DigiOMR/Digi OMR; DigiOSM/Digi OSM. | `index.md`, `our-products.md` | Canonical names chosen (see implementation-plan); aliases noted, not both published as separate products. |
| B6 | Entity name forms: "Securebyte Cyber Solutions Pvt. Ltd." vs "Private Limited"; also "Sbyte" in project name vs "Securebyte" in source. | footer corpus-wide | "Securebyte Cyber Solutions Pvt. Ltd." used (most frequent). |
| B7 | Monetisation/marketing guarantees on old templated pages ("guarantees secure delivery", "second to none", "error-free scoring") vs newer pages' careful "monitoring supports review, does not guarantee detection" framing. | old service pages vs `about-us.md`, `corporate-assessments.md` | Newer framing adopted; guarantee language dropped. |
| B8 | Careers location "Gurgaon (remote)" — ambiguous (city vs remote). | `careers.md` | Published verbatim. |

## C. Unclear claims needing definition

1. "OEMS-certified" workforce — expansion, certifier, validity? (`ancillary-services.md`)
2. ISO / CMMI / CERT-In string on About page — which apply, what scope, current certificates? (`about-us.md`)
3. "Digi Verse" vs SecureVision vs Dashboard — one product or three? (`index.md`)
4. OTR "DigiLocker-enabled*" — asterisk conditions? (`ancillary-services.md`)
5. "Police-verified" workforce — process/scope? (`ancillary-services.md`)
6. "10,000+ sheets/day" OMR capacity — per centre or total? (`index.md`)
7. Remote proctoring "iris & face checks" on personal devices — device requirements? (`index.md`)
8. Integration list: which ERPs/LMS/HR/ATS are actually supported today vs assessed per requirement? (`technology-integrations.md` says none implied)
9. Training & certification: who certifies, which courses, is an LMS offered or only assessment of training? (`training-certifications.md`)
10. Security-suite products: are they Digi Parikshak-built, resold, or partner products? Exam-specific use? (`our-products.md` + 9 pages)

## D. Questions requiring company confirmation (priority order)

1. **Q1 (Blocker)** Provide current certificates (ISO/CMMI/CERT-In or others) with numbers/scopes and
   approved logo files, or confirm no certification claims should appear.
2. **Q2 (Blocker)** Confirm the 5 homepage testimonials: real people? organisations? permission to
   publish with names/photos? Provide named client list + Logo1–6 identities and usage rights, or
   confirm they stay unpublished.
3. **Q3 (Blocker)** Provide the approved enquiry endpoint/CRM (or confirm email-based intake) for the
   demo/contact/partner/careers forms, plus a privacy policy text.
4. **Q4** Confirm founding year and the basis/date of the "8+ years / 20 Lakh+ / 145+ / 1000+" figures.
5. **Q5** Define "OEMS-certified" and "police-verified"; confirm workforce compliance wording for the site.
6. **Q6** Confirm canonical product names/aliases (SecureVision vs Digi Verse/Dashboard; ProtecView vs
   DigiProtect; LiveView vs DigiLive; seQRView vs DigiSecure) and which to present publicly.
7. **Q7** Confirm the security-suite product line's status (own products? partner/resold?), specs, and
   whether EnerGo (generators) and PathGuard (GPS/fleet) belong on a corporate exam-tech site.
8. **Q8** Confirm training & certifications offering in detail (catalogue, certifying bodies) or whether
   to limit site copy to "certification assessment delivery".
9. **Q9** Confirm current careers openings, work mode, and application channel.
10. **Q10** Confirm production domain for canonical/OG/sitemap URLs.
11. **Q11** Confirm whether the 3 blog posts (2024) should migrate, and supply any newer content/case studies.
12. **Q12** Confirm logo usage (supplied file is the stacked lockup) and availability of a horizontal
    lockup / favicon / social card assets.
