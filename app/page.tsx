import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Cctv,
  ClipboardCheck,
  FileSearch,
  ScanLine,
  ScrollText,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import SectionHeading from "@/components/SectionHeading";
import ConsoleVisual from "@/components/ConsoleVisual";
import DeliveryModes from "@/components/DeliveryModes";
import CtaBand from "@/components/CtaBand";
import { products, solutions, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Digi Parikshak — Secure Examinations & Assessments at Scale",
  description:
    "Complete examination lifecycle — delivery, AI proctoring, evaluation, operations and result processing — for institutions, government bodies and enterprises across India.",
};

const capabilities = [
  {
    icon: ClipboardCheck,
    title: "Exam Delivery Modes",
    text: "Conduct exams across the internet, campus labs, LAN/PXE offline centres and paper-based formats — or hybrid, per centre.",
    href: "/products/hybrid-test",
  },
  {
    icon: FileSearch,
    title: "Exam Evaluation & Results",
    text: "Evaluate answers faster and traceably using Digi OSM on-screen marking and high-speed Digi OMR scanning.",
    href: "/products/digi-osm",
  },
  {
    icon: ShieldCheck,
    title: "Exam Operations",
    text: "Centres, trained manpower, mock drills and real-time exam-day support — readiness checked before the first candidate sits.",
    href: "/services",
  },
  {
    icon: Cctv,
    title: "Security & Surveillance",
    text: "Protect integrity with biometric verification, AI-assisted proctoring, CCTV monitoring, audits and incident reporting.",
    href: "/products/ai-proctoring",
  },
];

// Deterministic cell borders for the stats band: 2x2 grid on mobile, 4-up on lg.
const statBorders = [
  "",
  "border-l border-line-soft",
  "border-t border-line-soft lg:border-l lg:border-t-0",
  "border-l border-t border-line-soft lg:border-t-0",
] as const;

const steps = [
  { n: "01", title: "Understand the requirement", text: "Assessment purpose, candidate volume, locations, schedule and existing infrastructure." },
  { n: "02", title: "Plan the delivery", text: "Platform, delivery mode, security controls and reporting requirements agreed up front." },
  { n: "03", title: "Prepare & execute", text: "Configuration, centre-readiness checks, mock runs and delivery with agreed support." },
  { n: "04", title: "Evaluate & hand over", text: "Responses processed, evaluation workflows completed, results and records handed over." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-blueprint relative overflow-hidden border-b border-line">
        <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-2 lg:px-8 lg:py-20">
          <Reveal>
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-primary-950 sm:text-5xl xl:text-[3.5rem]">
              Conduct secure examinations &amp; assessments at scale
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              The complete examination lifecycle — from candidate registration and delivery to AI
              proctoring, evaluation, operations and result processing — for educational
              institutions, government bodies and enterprises.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
              >
                Request a demo
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center rounded-lg border border-primary-200 bg-white px-6 py-3 text-base font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-50"
              >
                Explore products
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-2">
              {["Online examinations", "Centre-based & offline", "Hybrid delivery"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary-600" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <ConsoleVisual visual="exam" />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Track record" className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className={`px-2 py-8 text-center lg:py-10 ${statBorders[i]}`}
            >
              <p className="text-3xl font-bold tabular-nums tracking-tight text-primary-950 lg:text-4xl">
                <CountUp value={s.value} delay={i * 0.06} />
              </p>
              <p className="mt-1.5 text-sm font-medium text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Core capabilities"
            title="Everything the examination lifecycle needs, connected"
            text="Software, infrastructure coordination, operational support and evaluation workflows — aligned to your agreed scope, or engaged as standalone modules."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={i * 0.07}>
                  <Link
                    href={c.href}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-primary-950">{c.title}</h3>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                      Learn more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Delivery modes */}
      <section className="border-y border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Delivery modes"
            title="Choose the mode that fits each centre"
            text="Different centres have different connectivity, infrastructure and security needs. Configure centrally, then assign the right mode per centre or batch."
          />
          <Reveal className="mt-10">
            <DeliveryModes />
          </Reveal>
        </div>
      </section>

      {/* Digital evaluation showcase */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Digital evaluation & results"
                title="Faster, traceable evaluation — built for scale"
              />
              <p className="mt-4 leading-relaxed text-muted">
                Objective sheets through automated OMR scoring, descriptive scripts through secure
                on-screen marking. Centralised evaluator access, annotation-based checking,
                role-based permissions and a complete audit trail — with moderation and
                re-evaluation support.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Digi OMR — standard scanners, validated answer keys, exception checks",
                  "Digi OSM — masking, digital marking, moderation & live progress monitoring",
                  "Structured result processing and reporting for institutional review",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-ink-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span className="font-medium">{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/products/digi-osm" className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-700">
                  <FileSearch className="h-4 w-4" aria-hidden /> On-screen marking
                </Link>
                <Link href="/products/digi-omr" className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-2.5 font-semibold text-primary-700 transition-colors hover:border-primary-300">
                  <ScanLine className="h-4 w-4" aria-hidden /> OMR scanning
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ConsoleVisual visual="osm" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="border-y border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Products"
              title="Platform & products for every stage"
              text="Use the platform alone, or combine products into a coordinated examination programme."
            />
            <Reveal>
              <Link href="/products" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-700 hover:underline">
                View all products <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.slug} delay={(i % 4) * 0.06}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden />
                    </span>
                    <h3 className="mt-4 font-bold text-primary-950">{p.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-primary-700">{p.eyebrow}</p>
                    <p className="mt-2.5 flex-1 text-[0.93rem] leading-relaxed text-muted">{p.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                      Explore <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Solutions by sector"
            title="Tailored examination solutions for every sector"
            text="Assessment programmes shaped around candidate locations, infrastructure, connectivity and project requirements."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.slug} delay={(i % 3) * 0.07}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-primary-950">{s.name}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-primary-700">{s.eyebrow}</p>
                    <p className="mt-2.5 flex-1 leading-relaxed text-muted">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                      View solution <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="How we work"
            title="A clear path from requirement to result handover"
            text="A coordinated process keeps scope, responsibilities and delivery expectations clear at every stage. Your institution retains authority over policy, approval and publication."
          />
          <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.n} className="h-full">
                <Reveal delay={i * 0.07} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-6">
                    <p className="text-2xl font-bold tabular-nums text-primary-500">{s.n}</p>
                    <h3 className="mt-3 font-bold text-primary-950">{s.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Integrity */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal delay={0.05} className="order-2 lg:order-1">
            <ConsoleVisual visual="proctor" />
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionHeading
                eyebrow="Security & accountability"
                title="Integrity is designed into the delivery process"
              />
              <p className="mt-4 leading-relaxed text-muted">
                Examination integrity depends on how information, access and responsibilities are
                managed before, during and after the assessment. Controls are selected for the
                delivery model and agreed scope — monitoring supports review rather than
                independently establishing misconduct.
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { t: "Controlled access", icon: ShieldCheck, d: "Role-based permissions and defined access to examination functions and information." },
                { t: "Candidate verification", icon: UserCheck, d: "Identity checks, secure-browser controls and AI or human proctoring where required." },
                { t: "Traceable activity", icon: ScrollText, d: "Assessment logs, incident records and evaluation histories for authorised review." },
                { t: "Operational readiness", icon: ClipboardCheck, d: "Technical checks, mock runs, documented procedures and escalation arrangements." },
              ].map((b, i) => (
                <Reveal key={b.t} delay={i * 0.06}>
                  <div className="h-full rounded-xl border border-line bg-white p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <b.icon className="h-4.5 w-4.5" aria-hidden />
                    </span>
                    <h3 className="mt-3 font-bold text-primary-950">{b.t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
