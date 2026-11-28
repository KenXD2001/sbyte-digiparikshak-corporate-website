import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ContactForm } from "@/components/layout/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { buttonClasses } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Talk to the Digi Parikshak examination specialists — demo requests, onboarding, support for a running examination and partnership enquiries.",
  alternates: { canonical: "/company/contact" },
};

const NEXT_STEPS = [
  {
    icon: Users,
    title: "A specialist, not a queue",
    body: "Your enquiry reaches the team that runs examinations, so the first reply already understands your context.",
  },
  {
    icon: CalendarClock,
    title: "A scoping conversation",
    body: "We map candidate volume, delivery modes, security posture and timelines before quoting anything.",
  },
  {
    icon: ShieldCheck,
    title: "A concrete plan",
    body: "Delivery model, centre plan, run-sheet and reporting — dated, owned and reviewed with your team.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        href="/company/contact"
        eyebrow="Company"
        title="Talk to an examination specialist"
        description="Demo requests, onboarding, support for a running examination or a partnership — tell us what you need and we will route it to the right person."
        iconKey="map-pin"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {/* Form */}
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm shadow-primary-950/5 sm:p-8">
              <h2 className="text-2xl font-bold text-strong">Send an enquiry</h2>
              <p className="mt-2 text-sm leading-6 text-body">
                Fields marked with an asterisk are required. We only use your
                details to respond to this enquiry.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          {/* Direct channels + what happens next */}
          <div className="space-y-8">
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-line bg-subtle p-6">
                <h2 className="text-sm font-semibold tracking-wide text-strong uppercase">
                  Reach us directly
                </h2>

                <ul className="mt-5 space-y-4 text-sm text-body">
                  <li className="flex items-start gap-3">
                    <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    <span>
                      <span className="block text-xs font-medium text-muted-text">
                        Email
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="break-all font-medium transition-colors hover:text-primary-700"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    <span>
                      <span className="block text-xs font-medium text-muted-text">
                        Phone
                      </span>
                      {siteConfig.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                          className="block font-medium transition-colors hover:text-primary-700"
                        >
                          {phone}
                        </a>
                      ))}
                    </span>
                  </li>
                  {(
                    [
                      siteConfig.contact.registeredAddress,
                      siteConfig.contact.officeAddress,
                    ] as const
                  ).map((office) => (
                    <li key={office.label} className="flex items-start gap-3">
                      <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                      <span>
                        <span className="block text-xs font-medium text-muted-text">
                          {office.label}
                        </span>
                        {office.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-start gap-3">
                    <Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    <span>
                      <span className="block text-xs font-medium text-muted-text">
                        Response time
                      </span>
                      Within one business day, Monday to Saturday.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <h2 className="text-lg font-semibold text-strong">
                  What happens next
                </h2>
                <ul className="mt-5 space-y-5">
                  {NEXT_STEPS.map((step) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                        <step.icon aria-hidden className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-strong">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-body">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-primary-100 bg-linear-to-br from-primary-50 via-white to-primary-50 p-6">
                <h2 className="text-sm font-semibold tracking-wide text-strong uppercase">
                  Already decided?
                </h2>
                <p className="mt-3 text-sm leading-6 text-body">
                  The two structured forms get you a tailored plan faster than a
                  message.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/request-demo"
                    className={buttonClasses({ variant: "primary", size: "sm" })}
                  >
                    Request a demo
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Link>
                  <Link
                    href="/onboarding"
                    className={buttonClasses({ variant: "secondary", size: "sm" })}
                  >
                    Client onboarding
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Sector shortcuts — the fastest route for a visitor who knows their segment */}
      <section className="border-t border-line bg-subtle py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold text-strong">
              <Sparkles aria-hidden className="h-4 w-4 text-primary-600" />
              Looking for something specific?
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                { label: "Request a demo", href: "/request-demo" },
                { label: "Client onboarding form", href: "/onboarding" },
                { label: "FAQs", href: "/company/faqs" },
                { label: "Case studies", href: "/company/case-studies" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary-700"
                >
                  <span className="h-px w-0 bg-primary-600 transition-all duration-300 group-hover:w-3" />
                  {link.label}
                  <ArrowRight
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
