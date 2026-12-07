import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { sectors } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sectors We Serve",
  description:
    "Digi Parikshak examination management for schools, colleges and universities, coaching institutes, recruitment, employee certification, and skill & licensing programmes.",
};

export default function Sectors() {
  return (
    <>
      <PageHero
        crumb="Sectors"
        title="Examination programmes for every sector that certifies capability."
        lede="Volume, regulation, and candidate realities differ by sector. Find yours — the operating model is configured around it."
      />

      <section>
        <Container className="py-16 lg:py-20">
          <nav aria-label="Jump to a sector" className="flex flex-wrap gap-2">
            {sectors.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-[0.95rem] font-semibold text-body transition-colors hover:border-brand hover:text-brand-deep"
              >
                {s.title}
              </a>
            ))}
          </nav>
          <div className="mt-16 space-y-20">
            {sectors.map((s, i) => (
              <div key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <Reveal className={i % 2 ? "lg:order-2" : ""}>
                  <Image src={s.image} alt={s.alt} width={1600} height={1200} loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="photo-treat aspect-[16/10] w-full rounded-xl object-cover" />
                </Reveal>
                <Reveal delay={100}>
                  <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)]">{s.title}</h2>
                  <p className="mt-4 max-w-[58ch] text-[1.08rem] leading-relaxed text-body">{s.text}</p>
                  <Link href="/request-demo" className="link-arrow mt-6 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                    Discuss your programme <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Your sector, your volumes, your timeline." text="Tell us what you examine and when — we will map the delivery and lifecycle model that fits." />
    </>
  );
}
