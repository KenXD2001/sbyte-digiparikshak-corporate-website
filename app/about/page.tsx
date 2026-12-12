import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { company, solutions, stats, team } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Digi Parikshak — Examination Technology & Operations",
  description:
    "Digi Parikshak, a unit of Securebyte Cyber Solutions Pvt. Ltd., provides examination and assessment software with operational support for institutions, examination bodies, government organisations, PSUs and corporates.",
};

const capabilities = [
  { n: "01", title: "Examination software", text: "Platforms for internet-based examinations, local-server CBT, candidate registration, AI question-paper generation and digital evaluation." },
  { n: "02", title: "Infrastructure coordination", text: "Support for suitable examination venues, computer labs, local servers and the infrastructure required for the agreed delivery model." },
  { n: "03", title: "Operational support", text: "Centre-readiness checks, technical deployment, invigilation, candidate assistance and examination-day coordination." },
  { n: "04", title: "Monitoring & evaluation", text: "Proctoring, identity verification, surveillance, OMR processing, on-screen marking and result reporting, according to project scope." },
];

const principles = [
  { title: "Integrity", text: "Protect examination confidentiality and maintain clear accountability." },
  { title: "Practical execution", text: "Plan around actual infrastructure, connectivity and candidate needs." },
  { title: "Transparency", text: "Define responsibilities, report progress and document issues requiring review." },
  { title: "Continuous improvement", text: "Use delivery experience and feedback to strengthen processes and support." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Digi Parikshak"
        title="We make every examination count"
        text="Examination technology backed by operations support. We connect dependable software, prepared infrastructure and coordinated execution to help organisations deliver secure, accessible and accountable assessments."
      />

      <section className="border-b border-line bg-white" aria-label="Track record">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="px-2 py-8 text-center">
                <p className="text-3xl font-bold tabular-nums tracking-tight text-primary-950">{s.value}</p>
                <p className="mt-1.5 text-sm font-medium text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Who we are" title="Examinations need more than software" />
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              <p>
                Digi Parikshak, a unit of {company.legalName}, provides examination and assessment
                software with operational support for educational institutions, examination bodies,
                government organisations, PSUs and corporates.
              </p>
              <p>
                We support online, centre-based, offline and hybrid examinations — from candidate
                registration and test delivery to monitoring, evaluation and result processing.
              </p>
              <p>
                Organisations can engage us for an end-to-end examination programme or select
                individual products and services to complement their existing systems. We help shape
                the delivery model around candidate locations, infrastructure, connectivity and
                project requirements.
              </p>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-2.5 text-[0.95rem] font-medium text-ink-2 sm:grid-cols-2">
              {["Candidate-focused delivery", "Infrastructure-aware planning", "Coordinated operations", "Traceable workflows"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-600" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c.n} className="rounded-2xl border border-line bg-white p-6">
                  <p className="text-xl font-bold tabular-nums text-primary-500">{c.n}</p>
                  <h3 className="mt-2 font-bold text-primary-950">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Who we support" title="Different sectors. Different examination needs." />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.slice(0, 4).map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link href={`/solutions/${s.slug}`} className="group block h-full rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-700">
                    {String(i + 1).padStart(2, "0")} / Sector
                  </p>
                  <h3 className="mt-2 font-bold text-primary-950">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                    Explore <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-line bg-white p-7">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-primary-700">
                  <Target className="h-4 w-4" aria-hidden /> Our mission
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-[-0.01em] text-primary-950">Make examination delivery easier to coordinate</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  To make examination delivery easier to coordinate through practical technology,
                  clear processes and dependable operational support.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.07}>
              <div className="h-full rounded-2xl border border-line bg-white p-7">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-primary-700">
                  <Compass className="h-4 w-4" aria-hidden /> Our vision
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-[-0.01em] text-primary-950">Be a trusted partner in every assessment journey</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  To be a trusted examination and assessment partner for organisations seeking
                  secure, accessible and accountable delivery.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14">
            <SectionHeading eyebrow="Our principles" title="The values behind our work" />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06}>
                  <div className="h-full rounded-xl border border-line bg-white p-5">
                    <h3 className="font-bold text-primary-950">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-10 flex items-start gap-4 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary-700" aria-hidden />
            <p className="leading-relaxed text-ink-2">
              <span className="font-bold text-primary-950">Security &amp; accountability.</span>{" "}
              Role-based access, candidate verification, traceable activity logs and defined data
              handling are selected for the delivery model and agreed scope. Monitoring alerts
              support review rather than independently establish misconduct. Data access, retention
              and handover arrangements are defined per project.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Leadership team"
            title="Directors"
            text="Our leadership combines examination operations experience with technology and project delivery across India."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08} parallax={14}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white sm:flex-row">
                  <div className="relative aspect-square w-full shrink-0 sm:w-52">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 208px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-primary-950">{member.name}</h3>
                    <p className="mt-0.5 text-sm font-semibold uppercase tracking-[0.1em] text-primary-700">{member.role}</p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <p className="text-sm text-muted">
              Digi Parikshak is a unit of {company.legalName}, headquartered in Gurugram, Haryana —{" "}
              <Link href="/contact" className="font-semibold text-primary-700 hover:underline">contact our team</Link>{" "}
              or explore{" "}
              <Link href="/careers" className="font-semibold text-primary-700 hover:underline">career opportunities</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let's discuss your examination requirements" text="Whether you need an assessment platform, digital evaluation or coordinated examination delivery, tell us what you are planning — we will help identify the relevant products, services and support." />
    </>
  );
}
