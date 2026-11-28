import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote, Target, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { Reveal } from "@/components/ui/reveal";
import { buttonClasses } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "How examination bodies, universities and enterprises ran high-volume, high-stakes examinations on Digi Parikshak — the challenge, the approach and the outcome.",
  alternates: { canonical: "/company/case-studies" },
};

/**
 * Illustrative engagements until signed customer references are cleared for
 * publication. Each entry follows the same shape — challenge, approach,
 * outcome — so it can be swapped for a real, approved story without a layout
 * change.
 */
const CASES = [
  {
    sector: "State Public Service Commission",
    title: "A 2.4 lakh-candidate recruitment drive across 14 states",
    challenge:
      "A statewide recruitment examination had to run across 14 states with uneven connectivity, and every centre incident would become a vigilance question.",
    approach:
      "Hybrid delivery with region-aware centre planning, biometric verification at entry, live monitoring from a single operations desk, and a full rehearsal one week before the window.",
    outcome:
      "The examination ran with zero centre incidents and a complete audit trail that passed review without a single re-check request.",
    metrics: [
      { value: "2.4L", label: "Candidates" },
      { value: "14", label: "States" },
      { value: "0", label: "Centre incidents" },
    ],
  },
  {
    sector: "Multi-campus University Group",
    title: "Same-evening result publication for semester examinations",
    challenge:
      "Result day was the group's highest-risk day: manual evaluation dragged publication into weeks and every delay invited a challenge to the marks.",
    approach:
      "OMR scanning with automated scoring and normalisation, result publication from inside the same platform, and a re-derivable scoring trail for every candidate.",
    outcome:
      "Results were published the same evening and withstood scrutiny — disputes dropped because the evidence was already there.",
    metrics: [
      { value: "Same day", label: "Result turnaround" },
      { value: "100%", label: "Auditable scoring" },
      { value: "−68%", label: "Result-day queries" },
    ],
  },
  {
    sector: "Fortune-500 Enterprise",
    title: "Campus hiring at scale without impersonation",
    challenge:
      "Thousands of assessments a week, with impersonation the single biggest risk to a hiring process that had to stay defensible to candidates and audit.",
    approach:
      "Biometric verification before and during every assessment, question randomisation, and one dashboard that gave every stakeholder the same live view.",
    outcome:
      "Impersonation fell to zero across the hiring season and hiring managers could act on the dashboard instead of chasing spreadsheets.",
    metrics: [
      { value: "1000s", label: "Assessments / week" },
      { value: "0", label: "Impersonation cases" },
      { value: "1", label: "Live source of truth" },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbJsonLd href="/company/case-studies" />
      <PageHero
        href="/company/case-studies"
        eyebrow="Company"
        title="How it ran in practice"
        description="High-stakes examinations are won in the details — connectivity at the wrong moment, identity at the door, evidence after the result. Here is how those details were handled."
        iconKey="folder-kanban"
      />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {CASES.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-xs">
              {/* Header band */}
              <div className="border-b border-line bg-linear-to-br from-primary-50 via-white to-white px-6 py-6 sm:px-8">
                <p className="text-xs font-semibold tracking-wide text-primary-700 uppercase">
                  {item.sector}
                </p>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-balance text-strong sm:text-2xl">
                  {item.title}
                </h2>
              </div>

              <div className="grid gap-8 px-6 py-7 sm:px-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
                {/* Narrative */}
                <div className="space-y-5">
                  {[
                    { icon: Target, label: "The challenge", body: item.challenge },
                    { icon: ArrowRight, label: "The approach", body: item.approach },
                    { icon: TrendingUp, label: "The outcome", body: item.outcome },
                  ].map((block) => (
                    <div key={block.label} className="flex gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                        <block.icon aria-hidden className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-strong">
                          {block.label}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-body">
                          {block.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Metrics */}
                <div className="rounded-xl border border-line bg-subtle p-5">
                  <p className="text-xs font-semibold tracking-wide text-muted-text uppercase">
                    Outcome at a glance
                  </p>
                  <dl className="mt-4 space-y-4">
                    {item.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-xs text-muted-text">
                          {metric.label}
                        </dt>
                        <dd className="mt-0.5 text-2xl font-bold tracking-tight text-strong tabular-nums">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        {/* Closing CTA */}
        <Reveal>
          <div className="rounded-2xl border border-primary-100 bg-linear-to-br from-primary-50 via-white to-primary-50 p-8 text-center">
            <Quote aria-hidden className="mx-auto h-8 w-8 text-primary-300" />
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-balance text-strong">
              Your examination, mapped the same way
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-body">
              Tell us the volume, the sectors and the timeline — we will come
              back with the delivery and security model that fits, and a
              rehearsal before go-live.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/request-demo"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                Request a demo
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </Link>
              <Link
                href="/company/contact"
                className={buttonClasses({ variant: "secondary", size: "md" })}
              >
                Talk to our team
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
