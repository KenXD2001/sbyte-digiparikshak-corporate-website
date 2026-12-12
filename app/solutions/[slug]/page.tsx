import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { solutions } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) return {};
  return { title: `${solution.name} — ${solution.eyebrow}`, description: solution.short };
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) notFound();
  const others = solutions.filter((s) => s.slug !== slug).slice(0, 3);
  // Alternate column order per solution so pages are not identical templates.
  const flip = solutions.findIndex((s) => s.slug === slug) % 2 === 1;

  return (
    <>
      <PageHero
        eyebrow={`Solutions — ${solution.eyebrow}`}
        title={solution.name}
        text={solution.intro}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.name },
        ]}
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className={flip ? "lg:order-2" : undefined}>
            <Reveal>
              <SectionHeading eyebrow="The everyday challenge" title="What programmes like yours need" />
            </Reveal>
            <div className="mt-8 space-y-4">
              {solution.needs.map((n, i) => (
                <Reveal key={n.title} delay={i * 0.05}>
                  <div className="rounded-xl border border-line bg-white p-5">
                    <h3 className="font-bold text-primary-950">{n.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{n.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className={flip ? "lg:order-1" : undefined}>
            <Reveal>
              <SectionHeading eyebrow="What can be included" title="Capabilities" />
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="mt-8 rounded-2xl border border-line bg-surface p-6">
                {solution.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 border-b border-line-soft py-3 text-ink-2 last:border-0">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span className="font-medium">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="mt-5 rounded-2xl border border-primary-100 bg-primary-50 p-6">
              <h3 className="font-bold text-primary-950">How engagement can start</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{solution.engagement}</p>
              <p className="mt-3 text-sm text-muted">
                Scope, availability and operational arrangements are confirmed case by case. See{" "}
                <Link href="/faq" className="font-semibold text-primary-700 hover:underline">frequently asked questions</Link>{" "}
                or explore related{" "}
                <Link href="/products" className="font-semibold text-primary-700 hover:underline">products</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Continue exploring" title="Other solutions" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {others.map((s) => {
              const SIcon = s.icon;
              return (
                <Reveal key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <SIcon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-3 font-bold text-primary-950">{s.name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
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

      <CtaBand title={`Plan your ${solution.name.toLowerCase()} examination`} text="Share candidate volume, locations, dates and the services you already have. We will help plan a suitable approach — from one stage to the full examination cycle." />
    </>
  );
}
