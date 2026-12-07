import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { solutions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "End-to-end examination management by Digi Parikshak — online, offline and hybrid delivery across pre-examination, during-examination, and post-examination stages.",
};

export default function Solutions() {
  const modes = solutions.slice(0, 3);
  const stages = solutions.slice(3);

  return (
    <>
      <PageHero
        crumb="Solutions"
        title="End-to-end examination management, in every delivery mode."
        lede="Choose a delivery mode — online, offline, or hybrid — and cover the full lifecycle, or bring us in for a single stage. Either way, it runs as one programme."
      />

      <section aria-labelledby="modes" className="border-b border-line">
        <Container className="py-16 lg:py-20">
          <Reveal><h2 id="modes" className="text-[clamp(1.7rem,2.8vw,2.3rem)]">Delivery modes</h2></Reveal>
          <div className="mt-10 border-t border-line">
            {modes.map((s) => (
              <Reveal key={s.slug}>
                <div className="grid items-center gap-6 border-b border-line py-8 sm:grid-cols-12">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="photo-treat aspect-[16/10] w-full rounded-xl object-cover sm:col-span-4"
                  />
                  <div className="sm:col-span-6">
                    <h3 className="text-[1.45rem]">{s.title}</h3>
                    <p className="mt-3 max-w-[58ch] leading-relaxed text-body">{s.intro[0]}</p>
                    <p className="mt-3 text-[0.95rem] font-semibold text-muted">Lifecycle: {s.lifecycle}</p>
                  </div>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="link-arrow inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep sm:col-span-2 sm:justify-end"
                  >
                    Details <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist" aria-labelledby="stages">
        <Container className="py-16 lg:py-20">
          <Reveal><h2 id="stages" className="text-[clamp(1.7rem,2.8vw,2.3rem)]">Lifecycle stages</h2></Reveal>
          <Reveal delay={80}>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-body">
              Already have parts of the operation in place? Engage us stage by stage —
              registration, exam-day delivery, or evaluation and results.
            </p>
          </Reveal>
          <div className="mt-10 border-t border-line">
            {stages.map((s) => (
              <Reveal key={s.slug}>
                <Link href={`/solutions/${s.slug}`}
                  className="group grid items-center gap-2 border-b border-line py-7 transition-colors hover:bg-paper sm:grid-cols-12 sm:px-4">
                  <span className="text-[1.3rem] font-extrabold text-ink sm:col-span-4">{s.title}</span>
                  <span className="leading-relaxed text-body sm:col-span-6">{s.lede}</span>
                  <span className="flex items-center gap-2 font-bold text-brand-deep sm:col-span-2 sm:justify-end">
                    Explore <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
