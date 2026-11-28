import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { OnboardingForm } from "@/components/layout/onboarding-form";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Onboarding Form",
  description:
    "Tell us about your examination and our onboarding team will prepare a tailored implementation plan — covering delivery mode, security model, timelines and reporting.",
  alternates: { canonical: "/onboarding" },
};

const EXPECTATIONS = [
  {
    icon: Users,
    title: "A scoping call",
    body: "We map your candidate base, exam structure, policies and reporting needs with the people who own them.",
  },
  {
    icon: CalendarClock,
    title: "A tailored implementation plan",
    body: "Delivery model, centre plan, security configuration, run-sheet and result processing — dated and owned.",
  },
  {
    icon: ShieldCheck,
    title: "A rehearsal before go-live",
    body: "A full dry run with your team so the live examination is the second time you run the workflow.",
  },
  {
    icon: Sparkles,
    title: "Named support throughout",
    body: "A dedicated onboarding manager plus on-call support for every live examination window.",
  },
];

export default function OnboardingPage() {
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
                  Client Onboarding
                </span>
              </li>
            </ol>
          </nav>

          <Reveal>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary-700 uppercase">
                Client Onboarding
              </p>

              <h1 className="mt-6 text-4xl leading-[1.08] font-bold text-balance sm:text-5xl lg:text-6xl">
                Tell us about your examination
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-body">
                Share a few details and our onboarding team will come back with a
                tailored implementation plan — the right delivery model, the
                right security posture and a clear timeline.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-white" />
      </section>

      {/* Form + expectations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm shadow-primary-950/5 sm:p-8">
              <h2 className="text-2xl font-bold text-strong">
                Client onboarding form
              </h2>
              <p className="mt-2 text-sm leading-6 text-body">
                Fields marked below are required. We only use your details to
                respond to this enquiry.
              </p>
              <div className="mt-8">
                <OnboardingForm />
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={0.05}>
              <div>
                <h2 className="text-lg font-semibold text-strong">
                  What happens next
                </h2>
                <ul className="mt-5 space-y-5">
                  {EXPECTATIONS.map((item) => (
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
                    <Phone className="h-4 w-4 shrink-0 text-primary-600" />
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                      className="text-body transition-colors hover:text-primary-700"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </li>
                </ul>
                <Link
                  href="/company/contact"
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700"
                >
                  Contact details
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
