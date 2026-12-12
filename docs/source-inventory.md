# Source Inventory — things_for_website

Audit date context: files were crawled from the live site https://digiparikshak.com/ (see `things_for_website/INDEX.md`).
All 43 page files below were reviewed in full. Because every page repeats the same header navigation,
footer, "Stay Updated" block and a machine-generated "Links on this page" appendix, review was done on the
complete unique body of each page (boilerplate shared by 8+ pages removed), then verified against the raw
files for all factual claims used in `company-content-summary.md`. No other file types (PDF, DOCX, XLSX,
PPTX, images-as-files) exist in the folder — images are remote URLs referenced inside the Markdown only.

## Top-level files

| File | Type | Description | Reviewed | Extraction problems |
|---|---|---|---|---|
| `things_for_website/INDEX.md` | Markdown | Crawl sitemap: 43 pages, source URLs, 23 failed (404) URLs | yes | Produced by `crawl.py`; failed URLs listed at the end (all HTTP 404) |
| `things_for_website/crawl.py` | Python | Recursive same-domain crawler (BeautifulSoup) that produced `pages/*.md` | yes | None. Note: it drops scripts/styles/svg; form fields are rendered as placeholders, not values |

## Page files (43)

| File path | Size | Source URL | First headings | Successfully reviewed |
|---|---|---|---|---|
| `things_for_website/pages/about-us.md` | 18,794 B | https://digiparikshak.com/about-us | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / We make every | yes |
| `things_for_website/pages/ancillary-services.md` | 21,546 B | https://digiparikshak.com/ancillary-services | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Beyond the Exam. | yes |
| `things_for_website/pages/assessment-content.md` | 17,801 B | https://digiparikshak.com/assessment-content | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Good questions | yes |
| `things_for_website/pages/bio.md` | 16,214 B | https://digiparikshak.com/bio | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Verify Every Candidate.Secure Every Exam. | yes |
| `things_for_website/pages/blog.md` | 14,772 B | https://digiparikshak.com/blog | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Our Blogs | yes |
| `things_for_website/pages/blog1.md` | 17,212 B | https://digiparikshak.com/blog1 | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Why Choose Digi Parikshak for Online Exam | yes |
| `things_for_website/pages/blog2.md` | 15,533 B | https://digiparikshak.com/blog2 | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Why Online Exams Are Changing the Game:- | yes |
| `things_for_website/pages/blog3.md` | 17,792 B | https://digiparikshak.com/blog3 | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / A Comprehensive Guide to Digi Parikshak's | yes |
| `things_for_website/pages/careers.md` | 14,108 B | https://digiparikshak.com/careers | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Job Openings | yes |
| `things_for_website/pages/ClearVision.md` | 13,206 B | https://digiparikshak.com/ClearVision | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / ClearVision – Unmatched Clarity, Smarter  | yes |
| `things_for_website/pages/coaching.md` | 20,790 B | https://digiparikshak.com/coaching | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Run better test series across every batch | yes |
| `things_for_website/pages/colleges.md` | 22,364 B | https://digiparikshak.com/colleges | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Bring more control to your examination cy | yes |
| `things_for_website/pages/contact.md` | 15,056 B | https://digiparikshak.com/contact | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Contact Us | yes |
| `things_for_website/pages/CoreSight.md` | 13,599 B | https://digiparikshak.com/CoreSight | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / CoreSight – Smarter Monitoring, Stronger  | yes |
| `things_for_website/pages/corporate-assessments.md` | 19,917 B | https://digiparikshak.com/corporate-assessments | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Find the right fit. | yes |
| `things_for_website/pages/digi_faqs.md` | 24,066 B | https://digiparikshak.com/digi_faqs | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Clear answers for | yes |
| `things_for_website/pages/digi_omr.md` | 15,271 B | https://digiparikshak.com/digi_omr | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Faster Evaluation. | yes |
| `things_for_website/pages/digiaiqp.md` | 16,630 B | https://digiparikshak.com/digiaiqp | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Build Better Papers. | yes |
| `things_for_website/pages/EnerGo.md` | 13,298 B | https://digiparikshak.com/EnerGo | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / EnerGo – Uninterrupted Power, Anytime, An | yes |
| `things_for_website/pages/examination-centre-partners.md` | 17,901 B | https://digiparikshak.com/examination-centre-partners | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Your lab. | yes |
| `things_for_website/pages/FaceGuard.md` | 13,216 B | https://digiparikshak.com/FaceGuard | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / FaceGuard – Intelligent Recognition, Secu | yes |
| `things_for_website/pages/formPage/form.md` | 1,622 B | https://digiparikshak.com/formPage/form.html | Job Application Form | yes |
| `things_for_website/pages/government-exams-management.md` | 16,363 B | https://digiparikshak.com/government-exams-management | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Government Exams Management | yes |
| `things_for_website/pages/gvtpsu.md` | 23,397 B | https://digiparikshak.com/gvtpsu | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Public examinations. | yes |
| `things_for_website/pages/hybrid-test.md` | 20,385 B | https://digiparikshak.com/hybrid-test | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / One platform. | yes |
| `things_for_website/pages/index.md` | 22,171 B | https://digiparikshak.com/ | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Conduct Secure Examinations & Assessments | yes |
| `things_for_website/pages/institutional-business.md` | 18,539 B | https://digiparikshak.com/institutional-business | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Better outcomes | yes |
| `things_for_website/pages/LiveView.md` | 13,155 B | https://digiparikshak.com/LiveView | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / DigiLive – Real-Time Surveillance, Anytim | yes |
| `things_for_website/pages/OSM.md` | 15,642 B | https://digiparikshak.com/OSM | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Smarter Evaluation.Secure Digital Marking | yes |
| `things_for_website/pages/our-products.md` | 16,952 B | https://digiparikshak.com/our-products | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Cutting-Edge Solutions, | yes |
| `things_for_website/pages/our-services.md` | 15,182 B | https://digiparikshak.com/our-services | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Expert Solutions | Assessment Excellence | yes |
| `things_for_website/pages/our-team.md` | 13,787 B | https://digiparikshak.com/our-team | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Our Leadership Team | yes |
| `things_for_website/pages/partner-with-us.md` | 16,890 B | https://digiparikshak.com/partner-with-us | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Strong partnerships. | yes |
| `things_for_website/pages/PathGuard.md` | 13,208 B | https://digiparikshak.com/PathGuard | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / PathGuard – Real-Time GPS Tracking, Simpl | yes |
| `things_for_website/pages/private-exams-management.md` | 18,228 B | https://digiparikshak.com/private-exams-management | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Private Exams Management | yes |
| `things_for_website/pages/ProtecView.md` | 13,680 B | https://digiparikshak.com/ProtecView | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / DigiProtect – Smart Security, Smarter Pea | yes |
| `things_for_website/pages/recruitment.md` | 15,272 B | https://digiparikshak.com/recruitment | Recruitment & Campus Hiring | Digi Parikshak / Color Skins / Identify the right talent. | yes |
| `things_for_website/pages/schools.md` | 19,296 B | https://digiparikshak.com/schools | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Make school examinations easier to manage | yes |
| `things_for_website/pages/SecureVision.md` | 13,557 B | https://digiparikshak.com/SecureVision | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Secure Vision: Surveillance for Total Sec | yes |
| `things_for_website/pages/seQRView.md` | 13,323 B | https://digiparikshak.com/seQRView | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / DigiSecure – Intelligent Security, Total  | yes |
| `things_for_website/pages/technology-integrations.md` | 17,095 B | https://digiparikshak.com/technology-integrations | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Technology works | yes |
| `things_for_website/pages/training-certifications.md` | 17,749 B | https://digiparikshak.com/training-certifications | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Training & Certifications | yes |
| `things_for_website/pages/workforce-manpower-management.md` | 19,169 B | https://digiparikshak.com/workforce-manpower-management | Digi Parikshak | Government, Private, Corporate Exam Solutions / Color Skins / Workforce Management | yes |

## Failed / unreachable URLs recorded by the crawl (23)

All returned HTTP 404 at crawl time: education.php, higher-education.php, skill-development.php, campus-recruitment.php, digital-university.php, government-exam.php, defence-exam.php, public-sector.php, state-exams.php, enterprise.php, corporate-exams.php, lms-integration.php, talent-solutions.php, mission-vision.php, partners.php, case-studies.php, resources.php, faq.php, education-exams.php, technology-integration-partners.php, assessment-content-partners.php, institutional-business-partners.php, privacy-policy.
These were linked from the old site navigation but do not exist. Notably `privacy-policy` 404s even though
the institutional-partnership form references it. No content could be extracted from them; they are recorded
here rather than silently skipped.

## Extraction problems affecting the whole corpus

1. **Identical boilerplate on every page** — header nav, footer, newsletter block and contact strip repeat
   verbatim (incl. typos such as "Institutional & Buiseness Partnerships"). Deduplicated before review.
2. **Duplicate body copy on older template pages** — `private-exams-management.md`, `training-certifications.md`,
   `workforce-manpower-management.md` and `government-exams-management.md` render each paragraph twice
   (desktop + mobile blocks). Counted once.
3. **Gibberish filler sentences** — `blog1.md`, `blog2.md`, `blog3.md` contain orphaned template sentences
   (e.g. "In a free hour, when our power of choice is untrammelled…", "Reducing Redundancy: Equal blame belongs…")
   that carry no company information. Ignored as filler.
4. **Forms are placeholders** — crawl output shows `[input: name]`, `[form action=…]` stubs only; actual
   endpoints recorded where visible (Google Apps Script demo form, `save-email.php`, JotForm job form,
   per-page POST forms with honeypot tokens). No submission mechanism was verified live.
5. **Images are remote URLs, not files** — alt text was reviewed; image files themselves were not present in
   the folder. The official logo and the two director portraits were fetched from the same live site for
   visual verification (logo inspected; portraits inspected). Client logos (`Logo1.png`–`Logo6.png`) have no
   captions anywhere, so the organisations behind them cannot be identified from the material.
6. **No passwords, corruption or unsupported formats found** — corpus is plain UTF-8 Markdown + 1 Python file.
7. **"Links on this page" appendix** in each file is crawler-generated link inventory, not website content.

## Files reviewed for images/OCR

No local image, PDF or scanned files exist, so no OCR was required. Remote images referenced in alt text
include the logo (`assets/images/digi-logo-default.png`), hero/product imagery, testimonial portraits
(`assets/images/testimonials/*.webp` — stock-style portraits, see content-gaps.md) and unidentified client
logos (`assets/images/Logo1.png`–`Logo6.png`).
