import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  ChartColumn,
  Fingerprint,
  Mail,
  MonitorPlay,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DemoRequestForm } from "@/components/layout/demo-request-form";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Demo",
  description:
    "See the Digi Parikshak platform in action — pick a time and our examination specialists will walk you through the modules that matter to your organisation.",
  alternates: { canonical: "/request-demo" },
};

const SHOWCASE = [
  {
    icon: MonitorPlay,
    title: "Live examination walkthrough",
    body: "Watch a real candidate flow through registration, the exam itself and result processing.",
  },
  {
    icon: ScanLine,
    title: "Digi OMR in action",
    body: "See paper evaluation and automated scoring run against a sample answer sheet.",
  },
  {
    icon: Fingerprint,
    title: "Biometric verification",
    body: "Identity capture and match, including how it behaves on low-end devices.",
  },
  {
    icon: ChartColumn,
    title: "The Digi Dashboard",
    body: "One screen for registrations, live centres, candidate status and reporting.",
  },
  {
    icon: Sparkles,
    title: "AI question creation",
    body: "How question banks get drafted, tagged and reviewed with AI assistance.",
  },
  {
    icon: ShieldCheck,
    title: "Security and compliance",
    body: "The controls, audit trails and adherence story behind every run.",
  },
];

export default function RequestDemoPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-primary-50/80 via-white to-white text-strong">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/4 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-primary-200/50 blur-[110px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,91,245,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,91,245,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-text">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-primary-700">
                  Home
                </Link>
                <span aria-hidden>&rsaquo;</span>
                <span aria-current="page" className="text-strong">
                  Request a Demo
                </span>
              </li>
            </ol>
          </nav>

          <Reveal>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary-700 uppercase">
                {siteConfig.cta.label}
              </p>

              <h1 className="mt-6 text-4xl leading-[1.08] font-bold text-balance sm:text-5xl lg:text-6xl">
                See the platform in action
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-body">
                Pick a slot and one of our examination specialists will walk you
                through the modules that matter to your organisation — no slide
                deck, just the product.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#demo-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/30 transition-colors hover:bg-primary-700"
                >
                  Book a time
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-strong transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                >
                  Already decided? Start onboarding
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-white" />
      </section>

      {/* Form + showcase */}
      <section id="demo-form" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm shadow-primary-950/5 sm:p-8">
              <h2 className="text-2xl font-bold text-strong">
                Request your demo
              </h2>
              <p className="mt-2 text-sm leading-6 text-body">
                Tell us who you are and what you&apos;d like to see. We confirm a
                slot by email within one business day.
              </p>
              <div className="mt-8">
                <DemoRequestForm />
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={0.05}>
              <div>
                <h2 className="text-lg font-semibold text-strong">
                  What we&apos;ll cover
                </h2>
                <ul className="mt-5 space-y-5">
                  {SHOWCASE.map((item) => (
                    <li key={item.title} className="flex gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                        <item.icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-strong">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-body">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line bg-subtle p-6">
                <h2 className="text-sm font-semibold tracking-wide text-strong uppercase">
                  Prefer to talk first?
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-primary-600" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="break-all text-body transition-colors hover:text-primary-700"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CalendarClock className="h-4 w-4 shrink-0 text-primary-600" />
                    <Link
                      href="/company/contact"
                      className="text-body transition-colors hover:text-primary-700"
                    >
                      Full contact details
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
