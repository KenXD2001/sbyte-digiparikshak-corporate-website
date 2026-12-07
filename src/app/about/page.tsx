import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { lifecycle, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Digi Parikshak, a unit of Securebyte Cyber Solutions Pvt. Ltd., provides secure end-to-end examination management — online, offline, and hybrid — for institutions, government bodies, and enterprises across India.",
};

export default function About() {
  return (
    <>
      <PageHero
        crumb="About us"
        title="An examination platform built as an operation, not a tool."
        lede="Digi Parikshak is a unit of Securebyte Cyber Solutions Private Limited. We run examinations end to end — registration to results — for government, private, and corporate clients."
      />

      <section>
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-[clamp(1.7rem,2.8vw,2.3rem)]">What we do</h2>
              <p className="mt-5 max-w-[65ch] leading-relaxed text-body">
                Digi Parikshak is a secure examination and assessment platform enabling
                institutions, government bodies, and enterprises to conduct online,
                offline, and hybrid exams at scale. We support the complete exam
                lifecycle — from registration and delivery to monitoring, evaluation,
                and results.
              </p>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-body">
                Programmes can engage us for the full lifecycle or for specific stages
                where they need depth: pre-examination registration and scheduling,
                exam-day delivery and monitoring, or post-examination evaluation and
                result processing. Every stage connects through one candidate record.
              </p>
              <blockquote className="mt-8 border-l-4 border-brand pl-6 font-serif text-[1.35rem] italic leading-snug text-ink">
                “A strong focus on integrity, compliance, and operational reliability
                across India.”
              </blockquote>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5" delay={120}>
            <Image
              src="/images/campus.jpg"
              alt="A university campus served by examination programmes"
              width={1400}
              height={1050}
              className="photo-treat aspect-[4/3] w-full rounded-xl object-cover"
            />
            <p className="mt-3 text-[0.9rem] text-muted">Gurugram, Haryana — where our operations team is based.</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist" aria-labelledby="how-heading">
        <Container className="py-16 lg:py-20">
          <Reveal>
            <h2 id="how-heading" className="text-[clamp(1.7rem,2.8vw,2.3rem)]">Three commitments in every programme</h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
            {[
              ["Integrity", "Identity verification, secure material handling, and evaluation records that can be audited after results are declared."],
              ["Compliance", "Examination programmes answer to institutions, authorities, and candidates. Our processes are built to produce evidence, not assurances."],
              ["Reliability", "One accountable team across the lifecycle. Hand-offs between registration, delivery, and results are where programmes fail — we remove them."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="h-full">
                <div className="h-full bg-paper p-8">
                  <h3 className="text-[1.3rem]">{t}</h3>
                  <p className="mt-3 leading-relaxed text-body">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <Link href="/process" className="link-arrow mt-8 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
              See how an examination runs with us <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="lifecycle-heading">
        <Container className="py-16 lg:py-20">
          <Reveal>
            <h2 id="lifecycle-heading" className="text-[clamp(1.7rem,2.8vw,2.3rem)]">The lifecycle we operate</h2>
          </Reveal>
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {lifecycle.map((s) => (
              <li key={s.title} className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline">
                <span className="font-extrabold text-brand sm:col-span-1">{s.step}</span>
                <h3 className="text-[1.25rem] sm:col-span-3">{s.title}</h3>
                <p className="leading-relaxed text-body sm:col-span-8">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-mist" aria-labelledby="contact-heading">
        <Container className="grid gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <Reveal>
            <h2 id="contact-heading" className="text-[clamp(1.7rem,2.8vw,2.3rem)]">The organisation behind the platform</h2>
            <p className="mt-5 max-w-[60ch] leading-relaxed text-body">
              Digi Parikshak is operated by {site.legalName}. Reach the team directly —
              the same people who scope programmes are the people who answer.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <address className="space-y-5 not-italic">
              <p className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <span>
                  {site.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block font-semibold text-ink hover:text-brand-deep">{p}</a>
                  ))}
                </span>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <a href={`mailto:${site.email}`} className="font-semibold text-ink hover:text-brand-deep">{site.email}</a>
              </p>
              <p className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <span className="leading-relaxed">
                  <strong className="text-ink">Registered office:</strong> {site.registeredOffice.join(", ")}
                  <span className="mt-2 block"><strong className="text-ink">Office:</strong> {site.office.join(", ")}</span>
                </span>
              </p>
            </address>
          </Reveal>
        </Container>
      </section>

      <CtaBand title="Put your next examination on a proven footing." />
    </>
  );
}
