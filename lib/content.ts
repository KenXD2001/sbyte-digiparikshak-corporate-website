import {
  Bot,
  ClipboardCheck,
  Cctv,
  FileSearch,
  Fingerprint,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  MonitorSmartphone,
  Network,
  ScanLine,
  School,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Company constants — all verified in docs/company-content-summary.md */
/* ------------------------------------------------------------------ */

export const company = {
  legalName: "Securebyte Cyber Solutions Pvt. Ltd.",
  brand: "Digi Parikshak",
  email: "info@digiparikshak.com",
  phones: ["+91 74880 51388", "+91 98350 05697"],
  phoneHref1: "tel:+917488051388",
  phoneHref2: "tel:+919835005697",
  hours: "Mon–Fri, 9:30 AM – 6:00 PM IST",
  registeredOffice:
    "Office No 224, Suncity Business Tower, Unit No 218, Golf Course Road, Sector 54, Gurugram, Haryana – 122002, India",
  office:
    "AltF, Suncity Success Tower, Golf Course Extension Road, Sector 65, Gurugram, Haryana – 122101, India",
  linkedin: "https://www.linkedin.com/company/digiparikshak",
  x: "https://x.com/Digi_Parikshak",
  whatsapp: "https://wa.me/917488051388",
  maps: "https://maps.app.goo.gl/VdX15MVsdWujWr6x7",
};

export const stats = [
  { value: "8+", label: "Years of exam delivery" },
  { value: "20 Lakh+", label: "Candidates evaluated" },
  { value: "145+", label: "Cities covered" },
  { value: "1,000+", label: "Exam centres enabled" },
] as const;

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  visual: "exam" | "omr" | "osm" | "aiqp" | "proctor" | "biometric" | "hybrid" | "pxe";
  features: { icon: LucideIcon; title: string; text: string }[];
  workflow: { title: string; text: string }[];
  audience: string[];
};

export const products: Product[] = [
  {
    slug: "online-examinations",
    name: "Online Examination Platform",
    eyebrow: "Internet-based testing (IBT)",
    short:
      "Conduct examinations over the internet with secure-browser lockdown, scheduling, mock tests and centralised candidate management.",
    intro:
      "A web-based examination platform for remote and on-campus candidates. Configure assessments centrally — schedules, question formats, marking rules and candidate access — then deliver them over the internet with the level of monitoring your assessment requires.",
    icon: Globe,
    visual: "exam",
    features: [
      { icon: ShieldCheck, title: "Secure browser lockdown", text: "Restrict tab switching, screen sharing and virtual-machine use during the test, validated against candidate devices." },
      { icon: ClipboardCheck, title: "Scheduling & mock tests", text: "Schedule and reschedule examinations, and run mock tests to check device and system readiness before exam day." },
      { icon: Layers, title: "Flexible response types", text: "MCQs, descriptive answers, image-based responses and file uploads, configured per assessment." },
      { icon: Users, title: "Role-based access", text: "Admin, proctor, evaluator and controller roles with project-specific permissions and dashboard visibility." },
    ],
    workflow: [
      { title: "Configure", text: "Set up candidates, question papers, schedule, duration and marking rules." },
      { title: "Prepare", text: "Share access instructions and run a mock test for device checks." },
      { title: "Conduct", text: "Candidates attempt from an approved location with configured monitoring." },
      { title: "Process results", text: "Responses are processed and agreed scorecards and reports are prepared." },
    ],
    audience: ["Remote and home-based candidates", "On-campus examinations", "Recruitment screening at volume"],
  },
  {
    slug: "lan-pxe-cbt",
    name: "LAN / PXE Offline CBT",
    eyebrow: "Local-server computer-based testing",
    short:
      "Run examinations over the centre's local network — no active internet needed during the test, with central control and encrypted papers.",
    intro:
      "Exam data is synchronised and verified at the centre, then delivered to LAN-connected computers from a local server. Once set up, the examination runs without active internet access — a practical option for connectivity-constrained or high-security centres, with responses synchronising back to the central platform when connectivity is available.",
    icon: Network,
    visual: "pxe",
    features: [
      { icon: ShieldCheck, title: "Protected question papers", text: "Encrypted question papers with time-bound unlock keys and split-key workflows, plus encrypted response packaging." },
      { icon: MonitorSmartphone, title: "Whitelisted devices", text: "Central server control with secure-browser restrictions and whitelisted centre devices." },
      { icon: Cctv, title: "On-ground supervision", text: "Centre monitoring with CCTV, system logs and technical supervision during delivery." },
      { icon: Workflow, title: "Sync & reconcile", text: "Local responses synchronise with the central platform and reconcile against attendance and incident logs." },
    ],
    workflow: [
      { title: "Prepare the centre", text: "Local server, LAN and candidate PCs are checked and readied." },
      { title: "Synchronise & verify", text: "Exam data is transferred, verified and unlocked under controlled keys." },
      { title: "Conduct on LAN", text: "Candidates test over the local network without active internet." },
      { title: "Sync responses", text: "Responses return to the central platform for processing and reporting." },
    ],
    audience: ["Government & PSU examinations", "Centres with unreliable connectivity", "High-security, controlled environments"],
  },
  {
    slug: "hybrid-test",
    name: "Hybrid Test Delivery",
    eyebrow: "Online IBT + local-server CBT",
    short:
      "One programme, two delivery modes: assign online or local-server delivery per centre or batch, with unified central reporting.",
    intro:
      "Configure your assessment centrally, then choose the right mode for each centre or batch. Centres with reliable connectivity test online; others test from a prepared local server. Candidate data, responses and results stay in one integrated platform. Paper-based examinations are a separate option and can be supported with OMR or on-screen marking.",
    icon: Layers,
    visual: "hybrid",
    features: [
      { icon: MonitorSmartphone, title: "Centre-level flexibility", text: "Each centre or batch is assigned online IBT or local-server LAN delivery based on its infrastructure." },
      { icon: Workflow, title: "Reduced internet dependency", text: "Local-server exams run without active internet during the test once data is synchronised and verified." },
      { icon: ClipboardCheck, title: "Centralised management", text: "Candidate setup, question papers, schedules and mode allocation are managed from one place." },
      { icon: ScanLine, title: "Unified reporting", text: "Synchronised responses feed central result processing, scorecards and batch-wise reports." },
    ],
    workflow: [
      { title: "Configure centrally", text: "Subjects, schedule, duration, marking rules, candidates and papers." },
      { title: "Allocate centres & modes", text: "Online IBT or local-server delivery for each centre or batch." },
      { title: "Prepare the centre", text: "Synchronise and verify data; check server, LAN and PCs." },
      { title: "Conduct & sync", text: "Test online or locally; responses sync for central reporting." },
    ],
    audience: ["Multi-centre examination programmes", "All-India test series", "Admission & scholarship tests"],
  },
  {
    slug: "ai-proctoring",
    name: "AI Proctoring & Secure Browser",
    eyebrow: "Remote exam integrity",
    short:
      "AI-assisted monitoring with human control — secure browser lockdown, face and audio checks, recorded sessions and live oversight options.",
    intro:
      "Remote examinations can be supervised at four levels: basic secure-exam controls, AI proctoring, AI with super-proctor (hybrid) oversight, or AI with dedicated live human proctoring. AI flags events such as face mismatch, an additional person, a mobile phone or tab switching for human review; monitoring supports oversight and does not by itself establish misconduct.",
    icon: Bot,
    visual: "proctor",
    features: [
      { icon: ShieldCheck, title: "Secure browser lockdown", text: "Configured controls over tab switching, screen sharing and other applications during the session." },
      { icon: Sparkles, title: "AI + manual flags", text: "Face mismatch, additional person and device-use events flagged for proctor review, with recordings retained." },
      { icon: Users, title: "Human-in-the-loop", text: "Admin and proctor roles review incidents; live human proctors can intervene where that level is selected." },
      { icon: MonitorSmartphone, title: "Multi-device support", text: "Laptop, mobile and tablet sessions with audio/background checks and iris & face checks where configured." },
    ],
    workflow: [
      { title: "Choose control level", text: "Match oversight to the assessment's risk profile and rules." },
      { title: "Verify the candidate", text: "Identity and environment checks before the session starts." },
      { title: "Monitor & flag", text: "AI-assisted monitoring with recordings and reviewable flags." },
      { title: "Review incidents", text: "Human proctors review flagged events against your exam policy." },
    ],
    audience: ["Remote/recruitment assessments", "University internal & entrance tests", "Certification examinations"],
  },
  {
    slug: "digi-omr",
    name: "Digi OMR",
    eyebrow: "OMR evaluation",
    short:
      "Scan and evaluate objective answer sheets with automated scoring, error checks and structured result reporting — on standard scanners.",
    intro:
      "Digi OMR digitises objective answer sheets through a controlled workflow: sheets are scanned on standard flatbed or ADF scanners (or uploaded as JPG, PNG or PDF), evaluated against a validated answer key, and exceptions such as blank or double-marked responses are flagged for review before structured results are generated.",
    icon: ScanLine,
    visual: "omr",
    features: [
      { icon: ScanLine, title: "Standard scanners", text: "Process sheets using ordinary flatbed or ADF scanning workflows — no special scanner required." },
      { icon: ClipboardCheck, title: "Validated answer keys", text: "Objective responses are scored automatically against structured, validated keys." },
      { icon: FileSearch, title: "Bubble & error checks", text: "Blank responses, multiple marks and unusual patterns are identified at response level." },
      { icon: Layers, title: "Barcode & QR support", text: "Sheet identification and tracking through barcode or QR data, with auto-crop of photo and signature fields." },
    ],
    workflow: [
      { title: "Scan sheets", text: "Digitise answer sheets on flatbed or ADF scanners." },
      { title: "Upload files", text: "Upload JPG, PNG or PDF files for processing." },
      { title: "Auto-evaluate", text: "Apply answer keys and response-level checks; review exceptions." },
      { title: "Download results", text: "Generate detailed results with structured evaluation records." },
    ],
    audience: ["Objective answer-sheet evaluation", "Entrance & recruitment tests", "School and university assessments"],
  },
  {
    slug: "digi-osm",
    name: "Digi OSM — On-Screen Marking",
    eyebrow: "Digital evaluation",
    short:
      "Evaluate descriptive answer books digitally — scanning, masking, annotation-based marking, moderation and a complete audit trail.",
    intro:
      "Digi OSM converts physical answer books into secure digital scripts. Evaluators mark on screen with annotation tools under role-based access, while administrators track allocation, moderation, re-evaluation and progress from a central view. Identity masking protects evaluator independence, and every step is recorded for audit.",
    icon: FileSearch,
    visual: "osm",
    features: [
      { icon: ScanLine, title: "Secure scanning & QC", text: "Answer books are digitised through a controlled scanning and quality-check workflow." },
      { icon: ShieldCheck, title: "Masking & access control", text: "Controlled script identity and role-based permissions protect the integrity of evaluation." },
      { icon: ClipboardCheck, title: "Moderation & re-evaluation", text: "Configured review rounds, moderation and digital handling of re-evaluation and photocopy requests." },
      { icon: Workflow, title: "Live progress visibility", text: "Subject-wise progress, evaluator summaries and moderation insights for examination teams." },
    ],
    workflow: [
      { title: "Receive & scan", text: "Bundle receipt, tagging, book scanning and QC." },
      { title: "Secure & mask", text: "Scripts are masked and released under controlled access." },
      { title: "Evaluate", text: "Digital marking and annotation by allotted evaluators." },
      { title: "Moderate & report", text: "Review rounds, re-evaluation handling and result preparation." },
    ],
    audience: ["Universities & examination bodies", "Descriptive answer-script evaluation", "Institutions moving off paper-heavy evaluation"],
  },
  {
    slug: "ai-question-paper-generator",
    name: "AI Question Paper Generator",
    eyebrow: "AI-assisted paper setting",
    short:
      "Generate syllabus-aligned, bilingual question papers — faculty review and approve every paper before export.",
    intro:
      "Upload a syllabus, template or past papers, and the generator drafts questions aligned to sections, weightage, marking scheme and Bloom's Taxonomy levels. Faculty select subjects and difficulty mix, review and edit in a built-in workspace, and approve before export in PDF or DOCX. A/B/C sets and English/Hindi bilingual generation are supported, with a timestamped audit trail.",
    icon: Sparkles,
    visual: "aiqp",
    features: [
      { icon: Sparkles, title: "Blueprint-driven generation", text: "Sections, weightage, marking scheme and learning levels are read from your source documents." },
      { icon: Layers, title: "Multiple sets, controlled randomisation", text: "A/B/C versions to support fairness, generated within a role-based, secure workspace." },
      { icon: GraduationCap, title: "Faculty-controlled review", text: "Modify, replace, reorder or regenerate questions before approval and export." },
      { icon: ClipboardCheck, title: "Audit trail & question bank", text: "Generation, edits, approvals and exports are timestamped; approved questions can enrich a reusable bank." },
    ],
    workflow: [
      { title: "Upload source", text: "Syllabus, templates or past papers in DOCX/PDF." },
      { title: "Read blueprint", text: "Weightage, marking scheme and learning levels are applied." },
      { title: "Generate & review", text: "Faculty tune difficulty and topics, then edit and approve." },
      { title: "Export", text: "University-ready PDF/DOCX in the approved format." },
    ],
    audience: ["University examination cells", "Coaching academic teams", "Institutions setting recurring papers"],
  },
  {
    slug: "biometric-verification",
    name: "Biometric Verification",
    eyebrow: "Candidate authentication",
    short:
      "Fingerprint, iris and live-photo verification with offline-first capture, trained operators and audit-ready attendance.",
    intro:
      "Candidate identity is verified at the centre through configurable tab-based or station-based biometric workflows — fingerprint and iris capture with live photo, geotagging and timestamping. Capture continues without network dependency, and attendance reconciles into audit-ready records. Trained operators, device buffers and exception escalation are part of the operating model.",
    icon: Fingerprint,
    visual: "biometric",
    features: [
      { icon: Fingerprint, title: "Fingerprint, iris & live photo", text: "Multi-modal capture against admit card and photo ID, with roll-number record fetch." },
      { icon: Network, title: "Offline-first capture", text: "Secure capture continues when the network is unavailable, then reconciles centrally." },
      { icon: Users, title: "Trained manpower & devices", text: "Certified devices with trained operators, standby staffing and escalation for mismatches." },
      { icon: ClipboardCheck, title: "Audit-ready attendance", text: "Centre-wise and shift-wise records with verified-status reporting." },
    ],
    workflow: [
      { title: "Verify ID", text: "Admit card and valid photo ID are checked." },
      { title: "Capture", text: "Fingerprint or iris verification with live photo." },
      { title: "Confirm", text: "Verified status recorded; candidate proceeds." },
      { title: "Sync & reconcile", text: "Encrypted attendance reconciliation for final reports." },
    ],
    audience: ["High-stakes centre examinations", "Government & PSU recruitment", "Institutions requiring audit-ready attendance"],
  },
];

export const securityProducts = [
  { name: "SecureVision", text: "AI-powered surveillance system that observes the environment continuously and flags suspicious activity." },
  { name: "DigiProtect", text: "Smart monitoring that detects unauthorised access and raises real-time alerts." },
  { name: "CoreSight", text: "Infrastructure monitoring with performance tracking, vulnerability detection and proactive alerts." },
  { name: "DigiSecure", text: "Activity-detection security solution with an easy-to-use control panel." },
  { name: "PathGuard", text: "Real-time GPS tracking for assets and teams." },
  { name: "EnerGo", text: "Backup power with mobile and stationary generators for operational continuity." },
  { name: "DigiLive", text: "Cloud-based CCTV monitoring with real-time remote access." },
  { name: "ClearVision", text: "Camera system with AI-powered image enhancement for sharper surveillance visuals." },
  { name: "FaceGuard", text: "Facial recognition for identification and access control." },
] as const;

/* ------------------------------------------------------------------ */
/* Solutions                                                           */
/* ------------------------------------------------------------------ */

export type Solution = {
  slug: string;
  name: string;
  eyebrow: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  needs: { title: string; text: string }[];
  capabilities: string[];
  engagement: string;
};

export const solutions: Solution[] = [
  {
    slug: "schools",
    name: "Schools & School Groups",
    eyebrow: "Term exams, admissions & scholarships",
    short: "Plan and conduct school examinations through one connected workflow — delivery, evaluation and results included or standalone.",
    intro:
      "Schools coordinate candidate lists, schedules, batches, admit cards and communications in one defined process, then choose how each assessment is delivered: online, in the school lab, hybrid, or on paper with OMR/OSM evaluation. Digi Parikshak is an examination-focused platform — not a school ERP — and modules can be engaged singly.",
    icon: School,
    needs: [
      { title: "Too much manual coordination", text: "Candidate lists, schedules, batches and communications organised in a defined process." },
      { title: "Long hours checking scripts", text: "OMR for objective sheets and on-screen marking for descriptive scripts where suitable." },
      { title: "Different classes, different needs", text: "Subjects, durations, marking rules and question formats configured per assessment." },
      { title: "Marks take time to prepare", text: "Evaluation progress tracking with support for scorecards and reports." },
    ],
    capabilities: ["Exam administration & scheduling", "Online, lab, hybrid and paper delivery", "Digi OMR & Digi OSM evaluation", "Identity checks & monitoring options"],
    engagement: "Standalone modules (e.g. evaluation only) or a combined school assessment workflow.",
  },
  {
    slug: "universities-colleges",
    name: "Universities & Colleges",
    eyebrow: "Entrance, semester & remote programmes",
    short: "Entrance tests, PhD admissions, semester examinations and remote-programme assessments with institution-controlled evaluation.",
    intro:
      "Bring more control to the examination cycle: plan entrance and semester examinations across delivery modes, add centre and exam-day operations where needed, and run objective and descriptive evaluation with configured review stages. Evaluation policy, moderation rules, result approval and publication remain with the institution.",
    icon: GraduationCap,
    needs: [
      { title: "Multi-campus consistency", text: "Different campuses can use different modes within one programme, under central oversight." },
      { title: "Traceable evaluation", text: "Multi-round evaluation, moderation and rechecking under institution-defined policy." },
      { title: "PhD & entrance complexity", text: "Assessments planned around research areas, subjects, formats, locations and duration." },
      { title: "Existing systems to respect", text: "Integration needs assessed against your ERP; examination services complement, not replace, it." },
    ],
    capabilities: ["Entrance, semester & PhD examinations", "Campus / centre CBT & hybrid delivery", "OMR + on-screen marking with moderation", "Dashboards, reports and audit records"],
    engagement: "Start with one requirement — a delivery mode or an evaluation service — and add support as needed.",
  },
  {
    slug: "coaching-test-prep",
    name: "Coaching & Test Preparation",
    eyebrow: "Test series across every batch",
    short: "Run mock tests and competitive-exam series online, in coaching labs, or hybrid across branches — with scorecards and batch reports.",
    intro:
      "Deliver recurring test cycles for JEE & NEET, CUET, UPSC/SSC/banking, scholarship tests and olympiads. Branches can test online or from local servers in coaching labs, partner centres can extend reach, and academic teams keep control of papers with AI-assisted generation and faculty approval.",
    icon: ClipboardCheck,
    needs: [
      { title: "A repeatable test cycle", text: "Candidates, batches, schedules, duration and marking rules organised for recurring tests." },
      { title: "Branch-level flexibility", text: "Internet-based, lab-based or mixed delivery decided per branch or batch." },
      { title: "Useful question formats", text: "Objective and descriptive questions, including image-based and file-upload responses where supported." },
      { title: "Actionable results", text: "Scorecards and batch-wise reports prepared to the agreed test setup." },
    ],
    capabilities: ["Test setup & administration", "AI question-paper assistance", "Online, lab & partner-centre delivery", "Scorecards and batch-wise reporting"],
    engagement: "Platform-only, or combined with question preparation, centre support, monitoring and evaluation.",
  },
  {
    slug: "government-psu",
    name: "Government & PSU",
    eyebrow: "Recruitment, eligibility & certification exams",
    short: "Secure, multi-city public examinations — end-to-end programmes or defined tender work packages, PXE/LAN ready for constrained centres.",
    intro:
      "Public examinations combine software, centres, networks, security, staffing and result processing. Digi Parikshak supports the complete delivery plan or a clearly defined work package — as programme partner, technology provider, operations partner, or teaming member to a prime contractor or consortium, subject to tender conditions.",
    icon: Landmark,
    needs: [
      { title: "Connectivity-constrained centres", text: "PXE/LAN delivery runs over the local network without active internet during the exam." },
      { title: "Tender-shaped scopes", text: "Work packages for technology, centres, security, observers and evaluation with defined handovers." },
      { title: "Scale and accountability", text: "Candidate verification, technical observers and reconciliation across many cities." },
      { title: "Traceable closeout", text: "Attendance and incident reconciliation, OMR/OSM processing and agreed records." },
    ],
    capabilities: ["Recruitment, departmental, eligibility & entrance exams", "PXE/LAN, web, hybrid & paper modes", "Technical observers & exam-day staffing", "OMR/OSM evaluation and result support"],
    engagement: "End-to-end programme, specialist work package, teaming support, or standalone technology/operations.",
  },
  {
    slug: "corporate",
    name: "Corporate & Enterprises",
    eyebrow: "Hiring, learning & certification",
    short: "Assess applicants, campus candidates and employees — screening to certification — online, at centres, or hybrid, with graduated controls.",
    intro:
      "Structure hiring and skills assessments around your process: campus hiring, role-based knowledge tests, employee learning assessments, and certification & compliance testing. Choose the control level that fits the stakes — secure delivery settings, AI-assisted monitoring, or human/hybrid proctoring — and connect to existing HR, ATS or LMS systems where integration is assessed as feasible.",
    icon: Layers,
    needs: [
      { title: "Screening takes time", text: "Structured online assessments for early-stage screening and shortlisting workflows." },
      { title: "Candidates across locations", text: "Remote online, centre-based or hybrid delivery for distributed pools." },
      { title: "Stakes vary by programme", text: "Controls matched to assessment purpose — monitoring supports review, it does not guarantee detection." },
      { title: "Systems already hold your data", text: "Data-exchange requirements reviewed against your HR, ATS or LMS before any commitment." },
    ],
    capabilities: ["Campus & role-based assessments", "Certification & compliance testing", "Secure browser + proctoring options", "Scoring, reports and review stages"],
    engagement: "Platform-only, or a managed plan combining delivery, identity, monitoring and result processing.",
  },
  {
    slug: "recruitment-campus-hiring",
    name: "Recruitment & Campus Hiring",
    eyebrow: "Registration to selection",
    short: "Candidate registration, screening, secure skill assessments, automated evaluation, interviews and hiring analytics in one workflow.",
    intro:
      "Power a complete campus-hiring journey: structured registration and eligibility screening, configurable aptitude, technical and coding/domain assessments with AI + human proctoring, automated evaluation with configurable cut-offs, coordinated interview rounds, and reusable hiring reports for placement teams and recruiters.",
    icon: Users,
    needs: [
      { title: "High-volume drives", text: "Bulk candidate management and eligibility screening for single or multi-campus drives." },
      { title: "Credible skill measurement", text: "Aptitude, reasoning, technical and domain tests configured to the role." },
      { title: "Faster shortlisting", text: "Automated scoring, ranking/merit lists and configurable shortlisting rules." },
      { title: "Coordinated interviews", text: "Scheduling, panel management and structured feedback capture." },
    ],
    capabilities: ["Registration & eligibility screening", "Skill assessments with proctoring", "Automated evaluation & shortlisting", "Interview management & analytics"],
    engagement: "For colleges, universities, corporates and agencies running placement or recruitment drives.",
  },
];

/* ------------------------------------------------------------------ */
/* Services (ancillary / operations), partnership, careers, team, FAQ  */
/* ------------------------------------------------------------------ */

export const services = [
  { slug: "biometric-verification", icon: Fingerprint, title: "Biometric Verification", text: "Candidate authentication and attendance through tab-based or station-based fingerprint/iris workflows." },
  { slug: "cctv-control-room", icon: Cctv, title: "CCTV & Control Room", text: "Live centre visibility, multi-camera monitoring, incident tracking and post-exam review support." },
  { slug: "candidate-registration", icon: ClipboardCheck, title: "Candidate Registration", text: "Structured candidate onboarding, application data collection and exam-wise registration workflows." },
  { slug: "manpower-centre-operations", icon: Users, title: "Manpower & Centre Operations", text: "Invigilators, lab supervisors, biometric operators, technical staff and frisking teams for exam days." },
  { slug: "one-time-registration", icon: Layers, title: "One-Time Registration", text: "A reusable verified candidate profile supporting applications across multiple examinations." },
  { slug: "on-screen-marking", icon: FileSearch, title: "On-Screen Marking", text: "Digitise answer books for controlled digital evaluation, moderation, re-evaluation and monitoring." },
  { slug: "omr-scanning-processing", icon: ScanLine, title: "OMR Scanning & Processing", text: "Objective sheet scanning with validated answer keys, automated scoring and result reports." },
  { slug: "exam-day-technical-support", icon: Workflow, title: "Exam-Day Technical Support", text: "Centre readiness coordination, technical staffing, mock drills and operational escalation." },
  { slug: "frisking-entry-management", icon: ShieldCheck, title: "Frisking & Entry Management", text: "Entry-gate support, queue management and configured frisking arrangements with gender-compliant teams." },
] as const;

export const team = [
  {
    name: "Mr. Ankit Goyal",
    role: "Director",
    image: "/team/ankit-goyal.webp",
    alt: "Portrait of Mr. Ankit Goyal, Director at Digi Parikshak",
    bio: "Promoter of Suncity Projects, which has built residential projects across districts of Haryana, Jaipur and Vrindavan over two decades. Graduate of the Schack School of Real Estate, New York University, and an economics major from Boston University.",
  },
  {
    name: "Mr. Ritwik Singh",
    role: "Director",
    image: "/team/ritwik-singh.webp",
    alt: "Portrait of Mr. Ritwik Singh, Director at Digi Parikshak",
    bio: "Has orchestrated online examinations across India over six years, combining a finance background with technology-led assessment operations focused on transparency and integrity in examinations.",
  },
] as const;

export const careers = [
  {
    title: "Software Engineer",
    experience: "0–4 years",
    location: "Gurgaon (remote)",
    focus: "Platform engineering across examination delivery, evaluation and operations systems.",
  },
  {
    title: "Web Developer",
    experience: "0–4 years",
    location: "Gurgaon (remote)",
    focus: "Web experiences for candidates, evaluators and administrators across devices.",
  },
  {
    title: "UI/UX Developer",
    experience: "0–4 years",
    location: "Gurgaon (remote)",
    focus: "Interfaces and interaction design for high-volume assessment workflows.",
  },
  {
    title: "Data Analyst",
    experience: "0–4 years",
    location: "Gurgaon (remote)",
    focus: "Reporting and insights that help institutions review examination outcomes.",
  },
] as const;

export const partnerRoutes = [
  {
    slug: "centres",
    title: "Examination Centre Partners",
    eyebrow: "Facilities & centres",
    text: "Colleges, universities, training institutes and computer-lab operators can express interest in offering facilities for centre-based assessments. Readiness — infrastructure, power, security and availability — is reviewed per project.",
    points: ["Computer & network readiness", "Power backup and local support personnel", "Controlled entry and candidate facilities", "Confirmed availability for inspections and mock runs"],
  },
  {
    slug: "technology",
    title: "Technology & Integration Partners",
    eyebrow: "Products & integrations",
    text: "ERP, LMS and student-information providers, recruitment/ATS/HR technology, identity and surveillance specialists, and exam-infrastructure providers can explore defined use cases — from data exchange to joint client solutions.",
    points: ["Data exchange & integrations", "Complementary specialist capabilities", "Joint client solutions", "Technical validation or pilot where needed"],
  },
  {
    slug: "content",
    title: "Assessment Content Partners",
    eyebrow: "Subject & language expertise",
    text: "Faculty, trainers, domain specialists, publishers and content organisations contribute question development, content review, answers and marking guidance, and translation/language review for assessment programmes.",
    points: ["Question development to an agreed blueprint", "Accuracy, clarity and difficulty review", "Answer keys and marking criteria", "Translation preserving meaning and terminology"],
  },
  {
    slug: "institutional",
    title: "Institutional & Business Partnerships",
    eyebrow: "Network & opportunities",
    text: "Institutional networks, consultants, training organisations and regional providers can propose referrals, joint service offerings, regional collaboration, or skilling and certification initiatives with defined responsibilities.",
    points: ["Referral partnerships", "Joint service proposals", "Regional collaboration", "Institutional & skilling initiatives"],
  },
] as const;

export type Faq = { category: string; q: string; a: string };

export const faqs: Faq[] = [
  // Exam delivery
  { category: "Exam delivery", q: "What examination modes does Digi Parikshak support?", a: "Web-based examinations, LAN/PXE offline computer-based tests, campus-lab exams using a local server, paper-based examinations supported by OMR/OSM, and hybrid combinations assigned per centre or batch. Institutions can take end-to-end delivery or select standalone modules." },
  { category: "Exam delivery", q: "Can examinations run without active internet connectivity?", a: "LAN/PXE and campus-lab modes are designed for controlled intranet or local-server environments and do not require active internet during the candidate session once exam data has been synchronised and verified. The suitable setup depends on the centre's network and security requirements." },
  { category: "Exam delivery", q: "Can we use our existing computer labs?", a: "Yes — the campus-lab mode is designed for existing lab infrastructure and the institution's local server. Technical readiness and compatibility are reviewed before deployment." },
  { category: "Exam delivery", q: "Do all centres have to use the same mode in a hybrid programme?", a: "No. Each centre or batch can be assigned online IBT or local-server/LAN delivery based on its setup and requirements, with responses brought back into central reporting." },
  { category: "Exam delivery", q: "What response types can candidates submit?", a: "Supported types include MCQs, descriptive answers, image-based responses and file uploads. The exact configuration is confirmed for your assessment." },
  // Evaluation
  { category: "Evaluation & results", q: "What is On-Screen Marking (OSM)?", a: "OSM digitises the evaluation of scanned answer books. Evaluators mark answers on screen using annotation and scoring tools, while institutions manage allocation, moderation, progress tracking and result processing through a traceable workflow." },
  { category: "Evaluation & results", q: "Does OSM support moderation and re-evaluation?", a: "The OSM workflow includes moderation and review, and digital handling of re-evaluation, photocopy and grievance requests, aligned with your institution's examination rules. Evaluation policy and final approval remain with the institution." },
  { category: "Evaluation & results", q: "What is OMR processing? Do we need a special scanner?", a: "OMR processing evaluates objective answer sheets. It works with standard flatbed or ADF scanners and JPG/PNG/PDF uploads, applying validated answer keys and generating results with audit-ready logs. Scanner suitability should be checked against expected volume and sheet format." },
  { category: "Evaluation & results", q: "Can OMR identify blank or double-marked responses?", a: "Yes. OMR includes bubble detection and error checks for blank responses and double marking, along with barcode/QR tracking and anomaly-detection features." },
  { category: "Evaluation & results", q: "Can we engage Digi Parikshak for evaluation only?", a: "Yes. Digi OMR or Digi OSM can be discussed as standalone evaluation services, depending on answer-sheet format and workflow." },
  // Security
  { category: "Security & proctoring", q: "What proctoring options are available?", a: "Four levels: basic secure-exam controls, AI proctoring, AI with super-proctor/hybrid oversight, and AI with dedicated live human proctoring. The suitable level depends on the assessment's risk profile. AI flags support human review; they do not by themselves establish misconduct." },
  { category: "Security & proctoring", q: "Are biometric verification and attendance supported?", a: "Yes — fingerprint/iris capture with live photo, in tab-based (mobile) or station-based models, offline-first, with trained operators and audit-ready attendance reconciliation." },
  { category: "Security & proctoring", q: "Can multiple centres be monitored centrally?", a: "Centralised dashboards can provide multi-centre visibility, CCTV monitoring, centre readiness, system status, alerts and escalation. The monitoring plan depends on exam scope and locations." },
  { category: "Security & proctoring", q: "How are question papers protected in LAN/PXE exams?", a: "The LAN/PXE model includes encrypted question papers, time-bound unlock keys, split-key workflows, encrypted response packaging and logs of encryption/decryption events. Implementation details are reviewed during security planning." },
  // Technology & AI
  { category: "Technology & AI", q: "What does the AI Question Paper Generator do?", a: "It helps faculty generate papers aligned with syllabus, Bloom's Taxonomy, difficulty levels, section weightage and marking schemes — in MCQs, short/long answers, case studies and true/false — with faculty review and approval before export. A/B/C sets and English/Hindi bilingual generation are supported." },
  { category: "Technology & AI", q: "Can we upload syllabi or past question papers?", a: "Yes — syllabus documents, templates and past papers in DOCX/PDF formats can be used as part of the paper-generation workflow, subject to the agreed configuration." },
  { category: "Technology & AI", q: "Does Digi Parikshak integrate with our ERP, LMS, HR or ATS?", a: "Integration requirements are assessed case by case based on the systems, data fields and workflow involved. Digi Parikshak is an examination-focused platform, not a full school or university ERP, so integrations are confirmed individually rather than assumed." },
  { category: "Technology & AI", q: "Can user roles and permissions be configured?", a: "Yes. Role-based access can be configured for administrators, proctors, evaluators and controllers, along with client login options. Exact permissions are agreed during implementation." },
  // Operations
  { category: "Operations & support", q: "Can Digi Parikshak manage operations, not just software?", a: "Yes. The portfolio combines examination software with infrastructure coordination, certified manpower and nationwide operations — centre operations, surveillance, biometric support and result processing. Engage end-to-end or by selected module." },
  { category: "Operations & support", q: "What examination staff can be deployed?", a: "Depending on scope: system administrators, lab supervisors, chief invigilators, observers, technical observers, biometric operators and frisking/security staff, including dedicated female staff for appropriate roles." },
  { category: "Operations & support", q: "How is pricing calculated? Can we start with a pilot?", a: "Pricing depends on selected services, candidate volume, centres, duration, security/proctoring level and manpower scope. Flexible engagement may be available for pilots, semester rollouts and large-scale examinations — contact the team for a tailored proposal." },
  { category: "Operations & support", q: "What should we share to request a demo or proposal?", a: "Organisation and contact details, exam type, approximate candidate volume, preferred dates, number and locations of centres, delivery-mode preference, evaluation needs, required security level, and whether you need software only or end-to-end operations." },
];
