import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import ConsoleVisual from "@/components/ConsoleVisual";
import { products, securityProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products — Online Exams, OMR, OSM, AI Proctoring & Biometrics",
  description:
    "Digi Parikshak products: online examination platform, LAN/PXE CBT, hybrid delivery, AI proctoring, Digi OMR, Digi OSM, AI question paper generator and biometric verification.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Platform & products for the complete examination lifecycle"
        text="Delivery, proctoring, evaluation and verification — engage one product or combine them into a coordinated programme. Every capability below is scoped to your requirement."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden />
                    </span>
                    <h2 className="mt-4 text-lg font-bold text-primary-950">{p.name}</h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-primary-700">{p.eyebrow}</p>
                    <p className="mt-2.5 flex-1 leading-relaxed text-muted">{p.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                      Explore product <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-primary-700">Illustrative workspace</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-primary-950 sm:text-4xl">
              Built around real workflows, not stock imagery
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              The workspaces shown across this site are careful representations of documented
              capabilities — scanning and scoring flows, masked on-screen marking, faculty review
              of AI-drafted papers, candidate verification. Bring your syllabus, volumes and centre
              details and we will walk through the right configuration for your assessment.
            </p>
            <ul className="mt-6 space-y-3">
              {["Configuration matched to your delivery model", "Roles & permissions agreed per project", "Audit-ready records across every workflow"].map((t) => (
                <li key={t} className="flex gap-3 text-ink-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Check className="h-3 w-3" aria-hidden />
                  </span>
                  <span className="font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ConsoleVisual visual="aiqp" />
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-primary-700">Security & surveillance products</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-primary-950">Supporting security capabilities</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Monitoring and infrastructure products that complement examination security and
              operations. Specifications and deployment scope are confirmed per requirement — please
              talk to our team about fit.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {securityProducts.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 0.05}>
                <div className="h-full rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold text-primary-950">{p.name}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which products you need?" text="Share your candidate volume, locations and evaluation needs. We will help you identify a suitable combination — from a single module to end-to-end delivery." />
    </>
  );
}
