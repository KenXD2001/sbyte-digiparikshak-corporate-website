import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions — Schools, Universities, Government, Corporate & Coaching",
  description:
    "Examination solutions for schools, universities and colleges, coaching providers, government & PSU bodies, corporates, and recruitment & campus hiring programmes.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solutions shaped around your sector"
        text="Different sectors, different examination needs. Assessments are planned around their purpose, candidate locations, available infrastructure and delivery requirements — standalone modules or a connected programme."
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5.5 w-5.5" aria-hidden />
                    </span>
                    <h2 className="mt-4 text-lg font-bold text-primary-950">{s.name}</h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-primary-700">{s.eyebrow}</p>
                    <p className="mt-2.5 flex-1 leading-relaxed text-muted">{s.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                      View solution <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
