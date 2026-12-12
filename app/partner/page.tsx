import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { partnerRoutes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partner With Us — Centres, Technology, Content & Institutions",
  description:
    "Four ways to collaborate with Digi Parikshak: examination centre partners, technology & integration partners, assessment content partners, and institutional & business partnerships.",
};

const steps = [
  { title: "Share your interest", text: "Tell us about your capabilities and the collaboration you have in mind." },
  { title: "Discuss the fit", text: "We review the proposal against relevant requirements and opportunities." },
  { title: "Validate the approach", text: "Where appropriate, we assess infrastructure, compatibility, content quality or project scope." },
  { title: "Agree responsibilities", text: "Suitable collaborations proceed with clearly defined responsibilities and commercial terms." },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner ecosystem"
        title="Strong partnerships. Better examinations."
        text="Bring your capabilities to examination and assessment delivery. Explore collaboration across centres, technology, content and business networks — enquiries are reviewed individually, and submission does not confirm appointment, empanelment or project allocation."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Find your place in the network"
            title="Where could we work together?"
          />
          <div className="mt-10 space-y-6">
            {partnerRoutes.map((route, i) => (
              <Reveal key={route.slug} delay={i * 0.04}>
                <article className="grid grid-cols-1 gap-6 rounded-2xl border border-line bg-white p-7 lg:grid-cols-[1fr_1.2fr] lg:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-700">
                      {String(i + 1).padStart(2, "0")} · {route.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-[-0.01em] text-primary-950">{route.title}</h2>
                    <p className="mt-3 leading-relaxed text-muted">{route.text}</p>
                    <Link
                      href="/contact"
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-700 hover:underline"
                    >
                      Express interest <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                  <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2">
                    {route.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 rounded-xl bg-surface px-4 py-3 text-[0.95rem] font-medium text-ink-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="A clear starting point" title="How a partnership begins" />
          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-6">
                    <p className="text-xl font-bold tabular-nums text-primary-500">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-bold text-primary-950">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-8 max-w-3xl">
            <p className="text-sm leading-relaxed text-muted">
              Referral fees, revenue sharing, exclusivity, authority to represent Digi Parikshak and
              brand use are never assumed — any such arrangement requires a separate written agreement.
              Have a different proposal? Bring it to the conversation.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Let's explore what we can build together"
        text="Tell us about your capabilities and the collaboration you have in mind. Looking for examination services instead? Book a demonstration for your organisation."
      />
    </>
  );
}
