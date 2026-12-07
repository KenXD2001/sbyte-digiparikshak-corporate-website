/**
 * Single source of truth for site facts and content structure.
 * All company facts below are verified published facts (see docs/PROJECT_BRIEF.md).
 * Nothing unverified (clients, stats, awards, testimonials) is invented here.
 */

export const site = {
  name: "Digi Parikshak",
  legalName: "Securebyte Cyber Solutions Private Limited",
  url: "https://digiparikshak.com",
  tagline: "Examination Management Solutions",
  description:
    "Digi Parikshak is a comprehensive platform offering customised end-to-end Examination Management Solutions — from registration to result processing — for government, private, and corporate clients.",
  email: "info@digiparikshak.com",
  phones: ["+91 7488051388", "+91 9835005697"],
  registeredOffice: [
    "Office No 224, Suncity Business Tower, Unit No 218",
    "Golf Course Rd, Sector 54, Gurugram, Haryana – 122002",
  ],
  office: [
    "AltF, Suncity Success Tower, Golf Course Extension Road",
    "Sector 65, Gurugram, Haryana – 122101",
  ],
} as const;

export type Detail = {
  slug: string;
  kind: "solution" | "product";
  title: string;
  lede: string;
  intro: string[];
  whoFor: string;
  includes: string[];
  lifecycle: string; // which lifecycle stage(s) it serves
  image: string;
  imageAlt: string;
  metaDescription: string;
};

export const solutions: Detail[] = [
  {
    slug: "online-exams",
    kind: "solution",
    title: "Online Examinations",
    lede: "Secure, proctored examinations delivered over the web, at any scale.",
    intro: [
      "Online examinations remove the constraint of physical centres: candidates register, verify their identity, and sit the exam from where they are, while the programme team watches delivery live.",
      "Digi Parikshak supports the full online journey — question delivery, identity checks, remote monitoring, and evaluation — so a single programme can reach candidates across regions without building its own test infrastructure.",
    ],
    whoFor: "Institutions and programme owners who need scheduled or on-demand tests for distributed candidate bases, including entrance, recruitment, and certification programmes.",
    includes: ["Candidate registration and eligibility checks", "Scheduled and on-demand test delivery", "Remote proctoring and live monitoring", "Automated evaluation and result processing"],
    lifecycle: "Pre-examination → During examination → Post-examination",
    image: "/images/home-laptop.jpg",
    imageAlt: "A laptop, notebook and phone set out for an online examination at home",
    metaDescription: "Online examination management by Digi Parikshak — secure web-delivered, proctored exams with registration, monitoring and results handled end to end.",
  },
  {
    slug: "offline-exams",
    kind: "solution",
    title: "Offline Examinations",
    lede: "Centre-based paper examinations with secure handling and OMR evaluation.",
    intro: [
      "Paper-based examinations remain essential where connectivity, devices, or exam regulations require supervised centres. The operational burden sits in printing, distribution, collection, and accurate evaluation.",
      "Digi Parikshak supports offline programmes with secure answer-sheet handling and Digi OMR evaluation — fast, accurate scanning that replaces manual checking with an auditable record for every sheet.",
    ],
    whoFor: "Examination boards, universities, and institutions running large centre-based paper exams that need reliable evaluation at volume.",
    includes: ["Answer-sheet design and secure handling", "Centre-wise collection and tracking", "OMR scanning and evaluation", "Auditable result records"],
    lifecycle: "Pre-examination → During examination → Post-examination",
    image: "/images/exam-writing.jpg",
    imageAlt: "A candidate answering a paper examination",
    metaDescription: "Offline examination management by Digi Parikshak — centre-based paper exams with secure handling and fast, auditable OMR evaluation.",
  },
  {
    slug: "hybrid-exams",
    kind: "solution",
    title: "Hybrid Examinations",
    lede: "One programme, blended delivery — online where it suits, supervised where it matters.",
    intro: [
      "Most large programmes are neither fully online nor fully offline. Hybrid delivery lets each component run in the mode that fits: objective sections online, descriptive papers on paper, supervised centres for high-stakes components.",
      "Digi Parikshak plans hybrid programmes as a single operation — one registration, one candidate record, one results process — across every delivery mode in the programme.",
    ],
    whoFor: "Programme owners whose exams combine computer-based and paper-based components, or who are migrating from paper to computer-based testing in phases.",
    includes: ["Mode planning per component and centre", "Unified candidate registration and records", "Coordinated scheduling across modes", "Single evaluation and results workflow"],
    lifecycle: "Pre-examination → During examination → Post-examination",
    image: "/images/empty-classroom.jpg",
    imageAlt: "An examination hall set up with spaced desks",
    metaDescription: "Hybrid examination management by Digi Parikshak — online and offline components run as one programme, with unified registration and results.",
  },
  {
    slug: "pre-examination",
    kind: "solution",
    title: "Pre-Examination Services",
    lede: "Registration, eligibility, scheduling, and admit cards — handled before exam day.",
    intro: [
      "Most examination failures happen before the exam starts: incorrect registrations, missed eligibility, unclear schedules. Pre-examination services put the registration-to-admit-card pipeline under one accountable process.",
      "Digi Parikshak manages candidate registration, eligibility verification, scheduling, and admit card generation, with records that carry through delivery and results.",
    ],
    whoFor: "Any programme taking applications at volume — entrances, recruitments, certifications, and academic examinations.",
    includes: ["Application and registration management", "Eligibility verification", "Examination scheduling", "Admit card generation and issuance"],
    lifecycle: "Pre-examination",
    image: "/images/study-desk.jpg",
    imageAlt: "Application documents and notes on a desk",
    metaDescription: "Pre-examination services by Digi Parikshak — registration, eligibility checks, scheduling and admit cards for examination programmes.",
  },
  {
    slug: "during-examination",
    kind: "solution",
    title: "During-Examination Services",
    lede: "Live delivery, identity verification, and monitoring while the exam runs.",
    intro: [
      "Exam day is where integrity is won or lost. During-examination services cover identity verification at entry, secure delivery, and live monitoring across centres — online and offline.",
      "Programme teams get a live operational picture instead of chasing centre reports after the fact, and incidents are handled while they can still be acted on.",
    ],
    whoFor: "Programmes where exam-day integrity and live operational visibility matter — high-stakes, high-volume, or multi-centre examinations.",
    includes: ["Candidate identity verification", "Secure test delivery (online and centre-based)", "Live centre monitoring", "Incident handling during the exam window"],
    lifecycle: "During examination",
    image: "/images/lecture-hall.jpg",
    imageAlt: "A supervised examination session in progress",
    metaDescription: "During-examination services by Digi Parikshak — identity verification, secure delivery and live monitoring across online and offline centres.",
  },
  {
    slug: "post-examination",
    kind: "solution",
    title: "Post-Examination Services",
    lede: "Evaluation, scoring, results, and reporting — accurate and auditable.",
    intro: [
      "After the last candidate leaves, the most scrutiny-heavy work begins: evaluation, normalisation where applicable, result publication, and reporting to stakeholders.",
      "Digi Parikshak supports post-examination processing from OMR and online evaluation through result publication, with records that stand up to audit and enquiry.",
    ],
    whoFor: "Examination boards and institutions responsible for defensible results at scale.",
    includes: ["OMR and online evaluation", "Score processing and normalisation support", "Result publication", "Reporting for authorities and candidates"],
    lifecycle: "Post-examination",
    image: "/images/library-study.jpg",
    imageAlt: "Shelves of examination records in an archive",
    metaDescription: "Post-examination services by Digi Parikshak — evaluation, result processing and publication with auditable records.",
  },
];

export const products: Detail[] = [
  {
    slug: "digi-omr",
    kind: "product",
    title: "Digi OMR",
    lede: "Optical mark recognition for fast, accurate, auditable paper evaluation.",
    intro: [
      "Digi OMR reads completed answer sheets optically and converts them into structured, checkable result data — replacing days of manual counting and entry with a scanned, auditable record of every response.",
      "Sheets are processed centre-wise with exception handling for ambiguous marks, so evaluation teams work on the exceptions instead of the entire volume.",
    ],
    whoFor: "Boards and institutions evaluating large volumes of OMR answer sheets for entrance, recruitment, and academic examinations.",
    includes: ["High-volume answer-sheet scanning", "Response capture with exception reporting", "Centre-wise and batch-wise processing", "Exportable, auditable result data"],
    lifecycle: "Post-examination",
    image: "/images/pen-writing.jpg",
    imageAlt: "A pen marking answers on a lined answer sheet",
    metaDescription: "Digi OMR by Digi Parikshak — optical mark recognition for fast, accurate and auditable evaluation of paper answer sheets at volume.",
  },
  {
    slug: "digi-osm",
    kind: "product",
    title: "Digi OSM",
    lede: "Secure monitoring across every online and offline test centre.",
    intro: [
      "Digi OSM gives programme teams a live watch over examination centres — candidate flow, session status, and incidents — across online and offline venues from one operational view.",
      "Monitoring shifts from end-of-day centre reports to in-window visibility, when a problem can still be fixed.",
    ],
    whoFor: "Multi-centre programmes that need live operational oversight of delivery, for both computer-based and paper-based examinations.",
    includes: ["Live centre and session status", "Candidate flow and attendance visibility", "Incident flagging during the exam window", "Centre-wise operational reporting"],
    lifecycle: "During examination",
    image: "/images/empty-classroom.jpg",
    imageAlt: "An examination hall set up for monitored delivery",
    metaDescription: "Digi OSM by Digi Parikshak — secure live monitoring of online and offline examination centres from one operational view.",
  },
  {
    slug: "digi-verse",
    kind: "product",
    title: "Digi Verse",
    lede: "A virtual assessment environment for remote learners and distributed centres.",
    intro: [
      "Digi Verse is the virtual environment candidates step into for online assessment — structured, supervised, and consistent whether they sit at home, a campus lab, or a distributed centre.",
      "It carries the candidate experience for online programmes: entry checks, test delivery, and submission, connected to the same registration and results records as every other mode.",
    ],
    whoFor: "Institutions running online or blended programmes for learners spread across locations.",
    includes: ["Virtual test environment for candidates", "Entry and identity checks", "Consistent delivery across locations", "Connected registration and results records"],
    lifecycle: "During examination",
    image: "/images/students-laptops.jpg",
    imageAlt: "Learners completing assessments on laptops",
    metaDescription: "Digi Verse by Digi Parikshak — a virtual, supervised assessment environment for remote learners and distributed centres.",
  },
  {
    slug: "dashboard",
    kind: "product",
    title: "Digi Dashboard",
    lede: "One live operational view of every exam, centre, and candidate.",
    intro: [
      "The Digi Dashboard is where programme teams run the examination: registrations, schedules, live centre status, candidate records, and result processing in a single operational view.",
      "Instead of reconciling spreadsheets between teams, every function works from the same current picture of the programme.",
    ],
    whoFor: "Examination operations teams managing programmes of any size that need one reliable view instead of fragmented trackers.",
    includes: ["Registration and candidate records", "Schedule and centre management", "Live exam-day operational status", "Result processing and reporting"],
    lifecycle: "Pre-examination → During examination → Post-examination",
    image: "/images/team-laptops.jpg",
    imageAlt: "An operations desk with laptops monitoring examinations",
    metaDescription: "Digi Dashboard by Digi Parikshak — one live operational view of registrations, centres, candidates and results.",
  },
  {
    slug: "ai-question-creation",
    kind: "product",
    title: "AI Question Creation",
    lede: "Create, tag, and review question banks faster — with human review in control.",
    intro: [
      "Building a sound question bank is slow, expert-intensive work. AI-assisted creation drafts and organises questions so subject experts spend their time reviewing, refining, and approving — not starting from blank pages.",
      "Generated content stays under programme control: tagging, review, and approval workflows decide what enters the bank.",
    ],
    whoFor: "Boards and institutions building or refreshing large question banks for recurring examinations.",
    includes: ["AI-assisted question drafting", "Topic and difficulty tagging", "Expert review and approval workflow", "Organised question-bank management"],
    lifecycle: "Pre-examination",
    image: "/images/library-aisle.jpg",
    imageAlt: "A candidate browsing stacked reference material in a library",
    metaDescription: "AI Question Creation by Digi Parikshak — AI-assisted drafting with expert review for large, well-tagged question banks.",
  },
  {
    slug: "biometric-verification",
    kind: "product",
    title: "Biometric Verification",
    lede: "Face, fingerprint, and identity checks before and during every test.",
    intro: [
      "Identity is the foundation of a credible result. Biometric verification binds each candidate record to the person who actually sat the exam — at registration, at centre entry, and during online sessions.",
      "Verification records attach to the candidate's result file, so integrity can be demonstrated after the fact, not just asserted.",
    ],
    whoFor: "High-stakes programmes — recruitments, licensing, entrances — where impersonation risk must be controlled and evidenced.",
    includes: ["Face and fingerprint verification", "Identity checks at registration and entry", "Verification records linked to results", "Support for online and centre-based delivery"],
    lifecycle: "Pre-examination → During examination",
    image: "/images/campus.jpg",
    imageAlt: "An institutional campus entrance",
    metaDescription: "Biometric Verification by Digi Parikshak — face and fingerprint identity checks for credible, impersonation-resistant examinations.",
  },
];

export const sectors = [
  {
    slug: "schools",
    title: "Schools",
    text: "Examinations for school networks and boards — paper, online, or hybrid — with evaluation and results handled centrally.",
    image: "/images/school-kids.jpg",
    alt: "School students in a classroom lesson",
  },
  {
    slug: "colleges-universities",
    title: "Colleges & Universities",
    text: "Entrance, semester, and competitive examinations across campuses, with one candidate record from application to result.",
    image: "/images/campus.jpg",
    alt: "A university campus building with students",
  },
  {
    slug: "coaching-training-institutes",
    title: "Coaching & Training Institutes",
    text: "Test series, mock examinations, and performance analytics for high-volume practice and selection programmes.",
    image: "/images/students-laptops.jpg",
    alt: "Learners practising on laptops",
  },
  {
    slug: "recruitment-campus-hiring",
    title: "Recruitment & Campus Hiring",
    text: "Structured, proctored assessments for hiring drives and campus placement — fair process, defensible shortlists.",
    image: "/images/home-laptop.jpg",
    alt: "A candidate completing a recruitment assessment on a laptop",
  },
  {
    slug: "employee-training-certification",
    title: "Employee Training & Certification",
    text: "Internal training-linked assessments and certification programmes that verify capability, not attendance.",
    image: "/images/lecture-hall.jpg",
    alt: "Professionals attending a certification training session",
  },
  {
    slug: "skill-licensing-assessment",
    title: "Skill & Licensing Assessment",
    text: "Competency and licensing examinations that certify real-world capability against a defined standard.",
    image: "/images/study-desk.jpg",
    alt: "Assessment preparation materials on a desk",
  },
];

export const lifecycle = [
  {
    step: "01",
    title: "Pre-examination",
    text: "Registration, eligibility checks, scheduling, question papers, and admit cards — everything that must be right before a single candidate sits down.",
    points: ["Registration & eligibility", "Scheduling", "Admit cards", "Question-bank readiness"],
  },
  {
    step: "02",
    title: "During examination",
    text: "Identity verification, secure delivery in the chosen mode, and live monitoring across every centre while the exam runs.",
    points: ["Biometric verification", "Online / offline / hybrid delivery", "Live centre monitoring", "Incident handling"],
  },
  {
    step: "03",
    title: "Post-examination",
    text: "Evaluation, score processing, result publication, and reporting — with records that hold up to audit and enquiry.",
    points: ["OMR & online evaluation", "Result processing", "Publication", "Auditable records"],
  },
  {
    step: "+",
    title: "Ancillary services",
    text: "The support layer that keeps programmes running: candidate communication, helpdesk, and operational coordination around the exam window.",
    points: ["Candidate communication", "Helpdesk support", "Coordination"],
  },
];

export const faqs = [
  {
    q: "What does Digi Parikshak actually do?",
    a: "Digi Parikshak, a unit of Securebyte Cyber Solutions Pvt. Ltd., provides end-to-end examination management: registration, delivery (online, offline, or hybrid), monitoring, evaluation, and results — for government, private, and corporate clients.",
  },
  {
    q: "Can you run our existing paper-based exam, or only online exams?",
    a: "Both. Offline centre-based examinations are supported with secure handling and Digi OMR evaluation, and hybrid programmes combine paper and computer-based components under one registration and results process.",
  },
  {
    q: "How do candidate identities get verified?",
    a: "Through biometric verification — face and fingerprint checks at registration and centre entry, and during online sessions — with verification records linked to each candidate's result file.",
  },
  {
    q: "Who is Digi Parikshak for?",
    a: "Schools, colleges and universities, coaching and training institutes, employers running recruitment and campus hiring, and bodies running employee certification or skill and licensing assessments.",
  },
  {
    q: "Where are you based, and how do we reach you?",
    a: "We are based in Gurugram, Haryana, with a registered office on Golf Course Road, Sector 54 and an office on Golf Course Extension Road, Sector 65. Reach us at info@digiparikshak.com or +91 7488051388.",
  },
  {
    q: "How do we start — or see the platform first?",
    a: "Request a demo and our examination specialists will walk you through the modules relevant to your programme. For organisations ready to plan a specific examination, the contact form lets you share candidate volume, delivery modes, and timelines.",
  },
];

export const nav = [
  {
    label: "Solutions",
    href: "/solutions",
    links: [
      { label: "Online Examinations", href: "/solutions/online-exams" },
      { label: "Offline Examinations", href: "/solutions/offline-exams" },
      { label: "Hybrid Examinations", href: "/solutions/hybrid-exams" },
      { label: "Pre-Examination", href: "/solutions/pre-examination" },
      { label: "During Examination", href: "/solutions/during-examination" },
      { label: "Post-Examination", href: "/solutions/post-examination" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    links: [
      { label: "Digi OMR", href: "/products/digi-omr" },
      { label: "Digi OSM", href: "/products/digi-osm" },
      { label: "Digi Verse", href: "/products/digi-verse" },
      { label: "Digi Dashboard", href: "/products/dashboard" },
      { label: "AI Question Creation", href: "/products/ai-question-creation" },
      { label: "Biometric Verification", href: "/products/biometric-verification" },
    ],
  },
  { label: "Sectors", href: "/sectors", links: [] },
  { label: "Process", href: "/process", links: [] },
  { label: "About", href: "/about", links: [] },
] as const;
