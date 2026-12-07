import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The Digi suite by Digi Parikshak — Digi OMR, Digi OSM, Digi Verse, Dashboard, AI Question Creation, and Biometric Verification for secure examinations.",
};

export default function Products() {
  return (
    <>
      <PageHero
        crumb="Products"
        title="The Digi suite — purpose-built modules for every layer of assessment."
        lede="Evaluation, monitoring, virtual delivery, operations, question creation, and identity. Each module works within the full examination lifecycle, and together they run as one programme."
      />

      <section>
        <Container className="py-16 lg:py-20">
          <div className="space-y-16">
            {products.map((p, i) => (
              <div key={p.slug} className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Reveal>
                  <Image src={p.image} alt={p.imageAlt} width={1600} height={1200} loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="photo-treat aspect-[16/10] w-full rounded-xl object-cover" />
                </Reveal>
                <Reveal delay={100}>
                  <p className="text-[0.95rem] font-bold text-brand-deep">Lifecycle: {p.lifecycle}</p>
                  <h2 className="mt-3 text-[clamp(1.55rem,2.4vw,2rem)]">{p.title}</h2>
                  <p className="mt-4 max-w-[58ch] leading-relaxed text-body">{p.intro[0]}</p>
                  <Link href={`/products/${p.slug}`} className="link-arrow mt-5 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                    About {p.title} <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="See the suite working together." text="A short demo, scoped to your programme — pick the modules that matter and we will walk through them live." />
    </>
  );
}
