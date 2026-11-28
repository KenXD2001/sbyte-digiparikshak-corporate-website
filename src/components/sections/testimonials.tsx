import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Testimonials — named role + specific outcome.
 * Quotes are illustrative until real customer references are supplied.
 */
const TESTIMONIALS = [
  {
    quote:
      "We ran a 2.4 lakh-candidate recruitment drive across 14 states without a single centre incident. The audit trail alone saved us weeks in vigilance review.",
    name: "Controller of Examinations",
    role: "State Public Service Commission",
  },
  {
    quote:
      "Result day used to be our most anxious day. With Digi Parikshak's normalisation and reporting, we published results the same evening — and defended them easily.",
    name: "Registrar",
    role: "Multi-campus University Group",
  },
  {
    quote:
      "Campus hiring at our scale means thousands of assessments in a week. The biometric checks cut impersonation to zero and the dashboard kept every stakeholder honest.",
    name: "Head of Talent Acquisition",
    role: "Fortune-500 Enterprise",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What clients say"
            title="Trusted where the stakes are highest"
            description={
              <div className="flex items-center gap-2">
                <span className="flex text-warn-400" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="text-sm font-medium text-body">
                  Rated 4.9/5 by examination administrators
                </span>
              </div>
            }
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3" gap={0.1}>
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <figure className="relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10">
                <Quote
                  className="absolute top-6 right-6 h-8 w-8 text-primary-100"
                  aria-hidden
                />
                <blockquote className="relative flex-1 text-sm leading-7 text-body sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="relative mt-6 border-t border-line pt-5">
                  <p className="text-sm font-semibold text-strong">{t.name}</p>
                  <p className="mt-0.5 text-xs text-muted-text">{t.role}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
