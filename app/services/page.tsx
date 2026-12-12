import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import ConsoleVisual from "@/components/ConsoleVisual";
import { services, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — Biometrics, CCTV, Manpower, OMR/OSM & Exam-Day Operations",
  description:
    "Modular examination operations: biometric verification, CCTV & control room, candidate registration, manpower & centre operations, OMR/OSM processing and exam-day technical support.",
};

const workflow = [
  { title: "Register", text: "Candidate details collected and exam-wise records prepared." },
  { title: "Prepare", text: "Centre readiness audited — devices, staffing, schedules and networks." },
  { title: "Verify", text: "Candidates authenticated and attendance recorded as configured." },
  { title: "Monitor", text: "Surveillance, incident escalation and exam operations supported on the day." },
  { title: "Reconcile", text: "Logs, attendance, evaluation and reports brought together for handover." },
];

const roles = [
  "System administrators & technical observers",
  "Lab supervisors & chief invigilators",
  "Observers & invigilators",
  "Biometric operators",
  "Frisking & security staff — including dedicated female staff for appropriate roles",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Ancillary & operational services"
        title="Beyond the exam. Every detail secured."
        text="From candidate registration to biometric verification, CCTV monitoring, trained manpower and digital evaluation — select the operational modules you need, or bring them together for coordinated examination delivery."
      />

      <section className="border-b border-line bg-white" aria-label="Service footprint">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="px-2 py-7 text-center">
                <p className="text-2xl font-bold tabular-nums text-primary-950 lg:text-3xl">{s.value}</p>
                <p className="mt-1 text-sm font-medium text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Specialist services"
            title="A smoother examination lifecycle"
            text="Modular by design: single-centre or multi-location deployments with configurable workflows and responsibilities."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={(i % 3) * 0.06}>
                  <div id={s.slug} className="h-full rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden />
                    </span>
                    <h2 className="mt-4 font-bold text-primary-950">{s.title}</h2>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Coordinated delivery"
            title="One connected workflow. Clear operational hand-offs."
          />
          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((w, i) => (
              <li key={w.title} className="relative h-full">
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-5">
                    <p className="text-xl font-bold tabular-nums text-primary-500">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-bold text-primary-950">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Workforce & manpower"
              title="Trained people for exam day — and the days before it"
            />
            <p className="mt-4 leading-relaxed text-muted">
              Skilled deployment is what makes multi-centre examinations run consistently. Staffing
              plans are shaped to each examination — location, capacity and specific requirements —
              with readiness checks and mock drills ahead of exam day.
            </p>
            <ul className="mt-6 space-y-3">
              {roles.map((r) => (
                <li key={r} className="flex gap-3 text-ink-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Check className="h-3 w-3" aria-hidden />
                  </span>
                  <span className="font-medium">{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Also within scope: training &amp; certification assessment delivery for organisations
              running employee learning and certification programmes.{" "}
              <Link href="/solutions/corporate" className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary-700 hover:underline">
                Corporate assessments <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ConsoleVisual visual="biometric" />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Need reliable support beyond exam delivery?"
        text="Tell us your candidate volume, locations, exam format and required services. We'll help outline a practical service plan for your examination."
      />
    </>
  );
}
