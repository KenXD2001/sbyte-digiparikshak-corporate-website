import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Compass,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { buttonClasses } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Digi Parikshak",
  description:
    "Digi Parikshak is an examination management platform operated by Securebyte Cyber Solutions Private Limited — built for high-stakes examinations that cannot afford to go wrong.",
  alternates: { canonical: "/company/about" },
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Security is not a feature",
    body: "Biometric identity checks, encryption and audit trails are part of the pipeline, not an add-on you buy later.",
  },
  {
    icon: Globe,
    title: "Infrastructure that fits the region",
    body: "We plan around real connectivity — metro campuses, remote centres and low-bandwidth windows included.",
  },
  {
    icon: Layers,
    title: "End to end, one owner",
    body: "Registration, delivery, evaluation and results sit with one accountable team, so nothing falls between vendors.",
  },
  {
    icon: Users,
    title: "Configured, not templated",
    body: "Every engagement is shaped around your policies, candidate volume, timelines and reporting requirements.",
  },
];

const CAPABILITIES = [
  "Candidate registration, eligibility and admit cards",
  "Slot, centre and roster planning across regions",
  "Online, offline and hybrid examination delivery",
  "Remote proctoring and biometric identity verification",
  "OMR scanning, automated scoring and normalisation",
  "Result publication, analytics and audit reporting",
];

const FACTS = [
  { label: "Legal entity", value: siteConfig.legalName },
  { label: "Platform", value: "Digi Parikshak" },
  { label: "Model", value: "Per-examination, customised" },
  { label: "Typical go-live", value: "2–4 weeks" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd href="/company/about" />
      <PageHero
        href="/company/about"
        eyebrow="Company"
        title="Who we are"
        description="Digi Parikshak is a comprehensive platform offering customised, end-to-end Examination Management Solutions — from registration to result processing — for government, private and corporate clients."
        iconKey="info"
      />

      {/* Story */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:px-8">
          <Reveal>
            <div>
              <SectionHeading
                as="h2"
                eyebrow="Our story"
                title="Built by people who have run the examinations"
              />
              <div className="mt-6 space-y-5 text-base leading-8 text-pretty text-body">
                <p>
                  Digi Parikshak exists because high-stakes examinations keep
                  failing in the same places: connectivity at the wrong moment,
                  identity checks that can be talked around, result days that
                  turn into disputes, and a chain of vendors where nobody owns
                  the outcome.
                </p>
                <p>
                  We built one platform that owns the whole pipeline — candidate
                  registration, scheduling, delivery, evaluation and result
                  publication — and configured it around how each examination
                  body actually operates. Where infrastructure is uneven, the
                  platform is planned for it rather than hoped past it.
                </p>
                <p>
                  The platform is operated by{" "}
                  <strong className="font-semibold text-strong">
                    {siteConfig.legalName}
                  </strong>
                  , and every engagement runs with the same rule: a live
                  examination must be defensible after it ends, not just smooth
                  while it runs.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-subtle p-6 sm:p-7">
              <h2 className="text-sm font-semibold tracking-wide text-strong uppercase">
                At a glance
              </h2>
              <dl className="mt-5 space-y-4">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-line pb-4 last:border-0 last:pb-0"
                  >
                    <dt className="text-xs font-medium text-muted-text">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-strong">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-xs leading-5 text-muted-text">
                Need the formal details?{" "}
                <Link
                  href="/company/contact"
                  className="font-semibold text-primary-700 hover:underline"
                >
                  Contact our team
                </Link>{" "}
                for registration information and references.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              as="h2"
              eyebrow="What we stand for"
              title="Four commitments that shape every examination"
              description="These are not values on a wall — each one is a decision we make on your behalf and can be audited against."
            />
          </Reveal>

          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
            {PRINCIPLES.map((principle) => (
              <StaggerItem key={principle.title} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                    <principle.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-strong">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-body">
                    {principle.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <Reveal>
            <div>
              <SectionHeading
                as="h2"
                eyebrow="What the platform covers"
                title="One accountable pipeline"
                description="Every stage below runs inside the same platform, with the same audit trail and the same team behind it."
              />
              <Link
                href="/solutions"
                className={`group mt-8 ${buttonClasses({ variant: "primary", size: "md" })}`}
              >
                Explore solutions
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-line bg-white p-4 shadow-xs"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                    <Check aria-hidden className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-body">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Next steps */}
      <section className="bg-white px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-primary-100 bg-linear-to-br from-primary-50 via-white to-primary-50 px-6 py-12 sm:px-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full bg-primary-200/40 blur-[100px]"
              />
              <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
                    Keep exploring
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance text-strong sm:text-3xl">
                    See the platform, then decide
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-7 text-pretty text-body">
                    A demo takes about an hour and covers the modules that matter
                    to your examination — no slide deck.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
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
                    href="/company/leadership"
                    className={buttonClasses({ variant: "secondary", size: "md" })}
                  >
                    <Users aria-hidden className="h-4 w-4" />
                    Meet the team
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust strip — signals near the final CTA */}
      <section className="border-t border-line bg-subtle py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 sm:px-6 lg:px-8">
          {[
            { icon: BadgeCheck, label: "Security-first delivery" },
            { icon: Server, label: "Region-ready infrastructure" },
            { icon: Compass, label: "Registration to results" },
          ].map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-2 text-sm font-medium text-body"
            >
              <item.icon aria-hidden className="h-4 w-4 text-primary-600" />
              {item.label}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
