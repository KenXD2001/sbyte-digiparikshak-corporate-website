/**
 * Legal document content — privacy, terms and the accessibility statement.
 *
 * Written once, here, so the three pages share one layout and stay in sync.
 * `lastUpdated` is resolved at module scope (build time) for the same reason as
 * the copyright year: `new Date()` cannot run while prerendering with Cache
 * Components enabled.
 *
 * These are the standard corporate terms a site of this type needs. They are
 * drafted to be honest rather than to shift every risk onto the visitor, and
 * they should still be reviewed by your own counsel before launch.
 */

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  slug: "privacy" | "terms" | "accessibility";
  title: string;
  description: string;
  intro: string;
  sections: LegalSection[];
};

export const LEGAL_LAST_UPDATED = new Date().toISOString().slice(0, 10);

export const LEGAL_DOCS: Record<
  LegalDoc["slug"],
  LegalDoc
> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "What Digi Parikshak collects through this website, why it is collected, how long it is kept, and the choices you have.",
    intro:
      "This policy covers the Digi Parikshak corporate website. If you sit an examination on the platform, you will have been given the examination-specific privacy notice that applies to that engagement, and that notice takes precedence for the data it covers.",
    sections: [
      {
        id: "data-we-collect",
        heading: "1. What we collect",
        bullets: [
          "Contact details you give us directly — name, work email, phone number and organisation — when you submit the demo request, onboarding or contact forms.",
          "The content of your message, including anything you choose to tell us about your examination, volumes or timelines.",
          "Technical data that any website collects automatically — IP address, browser and device type, referring page and timestamps — used to keep the site secure and diagnose errors.",
          "An email address, if you subscribe to the newsletter from the footer.",
        ],
      },
      {
        id: "how-we-use",
        heading: "2. How we use it",
        bullets: [
          "To respond to your enquiry and arrange a demo, onboarding or support conversation.",
          "To prepare a scoped proposal — delivery mode, centre plan, security configuration and timeline.",
          "To send occasional product and examination insights, only if you subscribed, and only until you unsubscribe.",
          "To detect abuse of the forms and to keep an audit trail of what was submitted and when.",
        ],
      },
      {
        id: "basis",
        heading: "3. Why we are allowed to use it",
        paragraphs: [
          "For enquiries, we rely on taking steps at your request before entering a contract, and on our legitimate interest in responding to organisations that contact us.",
          "For the newsletter, we rely on your consent, which you can withdraw at any time by unsubscribing — every message carries the link.",
          "For security and audit logs, we rely on our legitimate interest in protecting the platform and demonstrating what happened.",
        ],
      },
      {
        id: "sharing",
        heading: "4. Who we share it with",
        paragraphs: [
          "We do not sell your data, and we do not share it for advertising. Submissions are delivered to our own CRM or email service so the right person can reply; we use service providers only to operate the site and to communicate with you, under contracts that restrict what they may do with the data.",
          "We will disclose data where we are legally required to, or to protect our rights, our users or the public — and we will tell you when we can.",
        ],
      },
      {
        id: "retention",
        heading: "5. How long we keep it",
        paragraphs: [
          "Enquiry data is kept while there is an active conversation or opportunity, and for a limited period afterwards so we can answer follow-up questions and keep records of what was agreed. Audit and security logs are kept for a longer, fixed period because their value is retrospective.",
          "Newsletter addresses are kept until you unsubscribe. You can ask us to delete your data at any time and we will, except where we must retain a record for legal or audit reasons.",
        ],
      },
      {
        id: "security",
        heading: "6. How we protect it",
        paragraphs: [
          "The site is served over HTTPS. Form submissions are transmitted to our delivery endpoint over TLS, access to that endpoint is restricted, and candidate examination data on the platform is encrypted in transit and at rest with role-based access and a complete audit trail.",
          "No system is perfect. If a breach affects your data we will notify you and the relevant regulator without undue delay, and we will tell you what we are doing about it.",
        ],
      },
      {
        id: "rights",
        heading: "7. Your choices",
        bullets: [
          "Ask what data we hold about you, and get a copy of it.",
          "Ask us to correct anything that is wrong, or delete what we no longer need.",
          "Object to processing based on legitimate interests, or ask us to restrict it while you do.",
          "Withdraw consent for the newsletter, at any time.",
          "Complain to your data protection authority if you are not satisfied with our answer.",
        ],
      },
      {
        id: "changes",
        heading: "8. Changes to this policy",
        paragraphs: [
          "If this policy changes, the date at the top of the page changes with it. Where a change materially affects how we use data you have already given us, we will tell you directly rather than relying on you noticing.",
        ],
      },
      {
        id: "contact",
        heading: "9. Contact",
        paragraphs: [
          "Questions about this policy, or a request about your own data, go to the team that runs the platform — use the contact page and we will route it to the right person.",
        ],
      },
    ],
  },

  terms: {
    slug: "terms",
    title: "Terms of Service",
    description:
      "The terms that apply when you use the Digi Parikshak corporate website and when we provide examination management services to your organisation.",
    intro:
      "These terms cover this website and, together with the signed agreement for your engagement, the way we work with examination bodies, institutions and enterprises. Where a signed agreement says something different, the signed agreement wins.",
    sections: [
      {
        id: "acceptance",
        heading: "1. Using this website",
        paragraphs: [
          "You may use this website to learn about the platform and to contact us. Do not use it to send unlawful, harmful or misleading content, to probe or attack the infrastructure, or to submit another person's data without their knowledge.",
          "The marketing figures on this site are illustrative until a signed engagement replaces them with your actual results. We would rather say that plainly than have you discover it later.",
        ],
      },
      {
        id: "engagement",
        heading: "2. Examination engagements",
        paragraphs: [
          "Delivery mode, candidate volume, security configuration, timelines and reporting are agreed during scoping and recorded in your implementation plan. That plan is the description of what each side has committed to.",
          "You are responsible for the eligibility rules, question content, marking scheme and result policy of your examination. We are responsible for running the pipeline you specify, securely and to the agreed standard.",
        ],
      },
      {
        id: "responsibilities",
        heading: "3. What each side provides",
        bullets: [
          "You: accurate candidate data, agreed question content, centre and network readiness, and timely sign-off at each rehearsal.",
          "Us: the platform, the operations desk during live windows, the audit trail, and the reporting described in your plan.",
          "Both: named contacts who can make decisions inside the examination window, and an agreed escalation path.",
        ],
      },
      {
        id: "ip",
        heading: "4. Content and intellectual property",
        paragraphs: [
          "The platform, its code, its design and the Digi Parikshak brand remain ours. Your examination content, candidate data and results remain yours — we process them to run your examination and return them to you.",
          "You may not copy the platform, its interface or its documentation, or use our name or marks without written permission.",
        ],
      },
      {
        id: "availability",
        heading: "5. Availability and support",
        paragraphs: [
          "We commit to the availability, support windows and incident response times recorded in your engagement, not to a marketing number. Incident history and audit logs are available to you on request.",
          "Planned maintenance is scheduled outside examination windows wherever possible, and notified in advance where it is not.",
        ],
      },
      {
        id: "liability",
        heading: "6. Liability",
        paragraphs: [
          "We are liable for damage we cause through negligence or breach, up to the limits set out in your signed agreement. We are not liable for indirect or consequential loss, including lost examination windows caused by events outside our control.",
          "Nothing in these terms limits liability that cannot be limited by law, including liability for fraud.",
        ],
      },
      {
        id: "term",
        heading: "7. Term and termination",
        paragraphs: [
          "Either side may end the relationship as set out in the signed agreement. On termination we return your data and delete our copies within the agreed period, except where audit rules require us to retain a record.",
        ],
      },
      {
        id: "law",
        heading: "8. Governing law",
        paragraphs: [
          "These terms are governed by the laws of India, and the courts of India have exclusive jurisdiction, unless your signed agreement says otherwise.",
        ],
      },
      {
        id: "changes",
        heading: "9. Changes",
        paragraphs: [
          "We may update these terms as the service changes. Where a change affects an active engagement, we will raise it with your named contact rather than applying it silently.",
        ],
      },
    ],
  },

  accessibility: {
    slug: "accessibility",
    title: "Accessibility Statement",
    description:
      "Our commitment to a WCAG 2.2 AA experience, the parts of this site we know still need work, and how to tell us when something blocks you.",
    intro:
      "We want this site usable by everyone who needs it — including people using a screen reader, a keyboard only, magnification, or a device with limited bandwidth. This page states where we are aiming, where we already are, and what we know is still broken.",
    sections: [
      {
        id: "standard",
        heading: "1. The standard we aim for",
        paragraphs: [
          "We build to WCAG 2.2 Level AA as the target for this website, and test with real assistive technology rather than automated overlays alone. We do not use accessibility overlay widgets: they do not fix the underlying problems, and they get in the way of the tools people already use.",
        ],
      },
      {
        id: "what-we-do",
        heading: "2. What is already in place",
        bullets: [
          "A skip-to-content link as the first focusable element on every page.",
          "Visible focus rings on every interactive element, and 44px minimum touch targets.",
          "Mega menus and the mobile drawer that work with a keyboard, arrow keys, Escape and focus return.",
          "A search palette (⌘K / Ctrl+K) that is a real dialog, with focus trapped inside while it is open.",
          "Every form field with a real label, inline errors wired with aria-describedby, and a summary that takes focus when a submission fails.",
          "Animations that respect prefers-reduced-motion — reveals, parallax, marquees and smooth scrolling all render their final state instantly.",
          "Breadcrumbs that mark exactly one item as the current page, and semantic headings in order on every page.",
        ],
      },
      {
        id: "known-limitations",
        heading: "3. What we know still needs work",
        paragraphs: [
          "Some older sections rely on placeholder imagery that has no text alternative yet, and a few decorative animations around the hero are still transition-based in ways that can feel heavy on low-end devices. Several pages are still marked 'content in progress' while their real copy is written, so their information architecture is complete but their content is thin.",
          "If something on this site blocks you, it is a defect — not an acceptable trade-off — and we would like to know about it.",
        ],
      },
      {
        id: "feedback",
        heading: "4. Tell us, and get an answer",
        paragraphs: [
          "Report an accessibility problem through the contact page and choose the topic that fits. Please include the page, what you were trying to do, and the assistive technology or browser you were using. We aim to acknowledge every report within one business day and to tell you what we will do about it, including the timescale.",
          "If you would rather not use a form, the contact page lists a direct email address and phone number.",
        ],
      },
      {
        id: "review",
        heading: "5. Review cycle",
        paragraphs: [
          "This statement is reviewed whenever the site changes materially, and at least once a quarter. The date at the top of the page is the date of the last review.",
        ],
      },
    ],
  },
};
