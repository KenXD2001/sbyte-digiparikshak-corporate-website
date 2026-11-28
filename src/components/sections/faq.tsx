import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const FAQS: AccordionItem[] = [
  {
    question: "Which delivery modes does Digi Parikshak support?",
    answer:
      "Online (remote-proctored), offline (centre-based paper with OMR evaluation), and hybrid formats that blend both. You can run a single exam in one mode or mix modes across centres depending on connectivity and policy.",
  },
  {
    question: "How do you prevent impersonation and cheating?",
    answer:
      "Layered controls: biometric identity verification before the exam, live remote proctoring during it, browser lockdown, question randomisation, and a complete audit trail. Flagged incidents are reviewed by our team, not auto-failed.",
  },
  {
    question: "Can it handle very large candidate volumes?",
    answer:
      "Yes. The platform is built for high-stakes, high-volume public examinations — from a few hundred candidates to several lakhs — with region-aware infrastructure that stays stable on low-bandwidth connections.",
  },
  {
    question: "What happens after the exam ends?",
    answer:
      "Evaluation (OMR or automated), normalisation, result publication and reporting run inside the same platform, with defensible data at every step so results can withstand scrutiny.",
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Most organisations go live in 2–4 weeks. We run a scoping call, deliver a tailored implementation plan, and do a full rehearsal with your team before the live examination window.",
  },
  {
    question: "Is our data secure and where is it stored?",
    answer:
      "Data is encrypted in transit and at rest and stored in-region. Access is role-based with SSO/MFA, and every action is written to an exportable audit log. Request the security whitepaper during your demo.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers to the questions we hear most"
              description="Still unsure about something specific to your examination? Our specialists answer within one business day."
            />
            <Link
              href="/company/faqs"
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700"
            >
              Browse all FAQs
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <Accordion items={FAQS} />
        </Reveal>
      </div>
    </section>
  );
}
