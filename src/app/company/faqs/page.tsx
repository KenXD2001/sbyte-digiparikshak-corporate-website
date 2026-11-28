import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { buttonClasses } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers on delivery modes, security, candidate volume, timelines, data residency and onboarding — the questions examination administrators ask most.",
  alternates: { canonical: "/company/faqs" },
};

const GROUPS: { title: string; blurb: string; items: AccordionItem[] }[] = [
  {
    title: "Delivery & scale",
    blurb: "How an examination actually gets run, at any volume.",
    items: [
      {
        question: "Which delivery modes does Digi Parikshak support?",
        answer:
          "Online (remote-proctored), offline (centre-based paper with OMR evaluation), and hybrid formats that blend both. You can run a single examination in one mode or mix modes across centres depending on connectivity and policy.",
      },
      {
        question: "Can it handle very large candidate volumes?",
        answer:
          "Yes. The platform is built for high-stakes, high-volume public examinations — from a few hundred candidates to several lakhs — with region-aware infrastructure that stays stable on low-bandwidth connections. Peak-window load is rehearsed before go-live, not discovered during it.",
      },
      {
        question: "What if connectivity drops at a centre mid-exam?",
        answer:
          "Responses are cached locally on the candidate device and reconcile when the link returns. Centres are planned around real regional connectivity rather than best-case assumptions, and every examination window has a monitored fallback path.",
      },
      {
        question: "Can we run examinations across multiple regions or states?",
        answer:
          "Yes — regional scheduling, centre logistics and reporting are first-class. Multi-region drives are run on shared infrastructure with region-pinned data, so a state-level review sees only its own candidates.",
      },
    ],
  },
  {
    title: "Security & integrity",
    blurb: "The controls that keep a result defensible.",
    items: [
      {
        question: "How do you prevent impersonation and cheating?",
        answer:
          "Layered controls: biometric identity verification before the exam, live remote proctoring during it, browser lockdown, question randomisation, and a complete audit trail. Flagged incidents are reviewed by our team, not auto-failed — a false accusation is as damaging as a missed one.",
      },
      {
        question: "Is our data secure, and where is it stored?",
        answer:
          "Data is encrypted in transit and at rest and stored in-region. Access is role-based with SSO/MFA, and every action is written to an exportable audit log. Request the full security whitepaper during your demo.",
      },
      {
        question: "Who can see candidate data during and after the examination?",
        answer:
          "Only the roles you authorise. Examiners, invigilators, centre admins and auditors each see a scoped view, and every access is logged. You can export the log for vigilance or RTI-style review at any time.",
      },
      {
        question: "What happens if a candidate disputes a result?",
        answer:
          "Every answer, timestamp, biometric event and marking decision is retained, so a re-check is an evidence trail rather than an argument. Normalisation and scoring parameters used for that examination are re-derivable on demand.",
      },
    ],
  },
  {
    title: "Working with us",
    blurb: "Onboarding, support and commercial questions.",
    items: [
      {
        question: "How long does onboarding take?",
        answer:
          "Most organisations go live in 2–4 weeks. We run a scoping call, deliver a tailored implementation plan, and do a full rehearsal with your team before the live examination window.",
      },
      {
        question: "What does the onboarding process involve?",
        answer:
          "A scoping call, a tailored implementation plan covering delivery model, centre plan, security configuration and run-sheet, then a full dry run. You get a named onboarding manager plus on-call support for every live examination window.",
      },
      {
        question: "Do you support examinations our team has already designed?",
        answer:
          "Yes. Bring your own question banks, blueprint, marking scheme and result policy — or use our AI-assisted question creation to build them. The platform is configured around your examination, not the other way round.",
      },
      {
        question: "What support is available during a live examination?",
        answer:
          "A monitored operations desk for the whole window, with escalation to engineering for platform-level incidents. The Digi Dashboard gives your stakeholders the same live view our team works from.",
      },
      {
        question: "How is pricing structured?",
        answer:
          "Per examination and per candidate, scoped to the modules and delivery modes you use. Because every engagement is customised, pricing follows a scoping call rather than a rate card — the request-a-demo form is the fastest way to get a number.",
      },
    ],
  },
];

export default function FaqsPage() {
  return (
    <>
      <BreadcrumbJsonLd href="/company/faqs" />
      <PageHero
        href="/company/faqs"
        eyebrow="Company"
        title="Questions examination administrators ask"
        description="Delivery modes, security, scale, timelines and onboarding — answered plainly, without the sales gloss."
        iconKey="circle-help"
      />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-16">
          {GROUPS.map((group) => (
            <section key={group.title}>
              <Reveal>
                <h2 className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
                  {group.title}
                </h2>
                <p className="mt-2 text-lg leading-8 text-pretty text-body">
                  {group.blurb}
                </p>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="mt-6">
                  <Accordion items={group.items} />
                </div>
              </Reveal>
            </section>
          ))}
        </div>

        {/* Still stuck? */}
        <Reveal>
          <div className="mt-16 rounded-2xl border border-line bg-subtle p-8 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
              <MessageCircleQuestion aria-hidden className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-balance text-strong">
              Still have a question?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-body">
              Our examination specialists answer within one business day — no
              script, no gated content.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/company/contact"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Ask our team
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </Link>
              <Link
                href="/request-demo"
                className={buttonClasses({ variant: "secondary", size: "md" })}
              >
                Request a demo
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
