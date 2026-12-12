import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ConsoleVisual from "@/components/ConsoleVisual";
import CtaBand from "@/components/CtaBand";
import { products } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.eyebrow}`,
    description: product.short,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const Icon = product.icon;
  const others = products.filter((p) => p.slug !== slug).slice(0, 3);
  // Alternate composition per product so detail pages are not identical templates.
  const flip = products.findIndex((p) => p.slug === slug) % 2 === 1;

  return (
    <>
      <PageHero
        eyebrow={`Products — ${product.eyebrow}`}
        title={product.name}
        text={product.intro}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid grid-cols-1 max-w-7xl items-start gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal className={flip ? "lg:order-2" : undefined}>
            <ConsoleVisual visual={product.visual} />
            <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
              <h2 className="flex items-center gap-2.5 font-bold text-primary-950">
                <Icon className="h-5 w-5 text-primary-600" aria-hidden />
                Typically used for
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.audience.map((a) => (
                  <li key={a} className="flex gap-2.5 text-ink-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                    <span className="font-medium">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className={flip ? "lg:order-1" : undefined}>
            <Reveal>
              <SectionHeading eyebrow="Key capabilities" title="What it includes" />
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {product.features.map((f, i) => {
                const FIcon = f.icon;
                return (
                  <Reveal key={f.title} delay={i * 0.06}>
                    <div className="h-full rounded-xl border border-line bg-white p-5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                        <FIcon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="mt-3 font-bold text-primary-950">{f.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="How it works" title={`From setup to outcome — ${product.name}`} />
          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {product.workflow.map((w, i) => (
              <li key={w.title} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-6">
                    <p className="text-2xl font-bold tabular-nums text-primary-500">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-bold text-primary-950">{w.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{w.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10">
            <p className="text-sm text-muted">
              Engagement can start with this product alone or combined with delivery, centre
              operations, monitoring and evaluation services.{" "}
              <Link href="/faq" className="font-semibold text-primary-700 hover:underline">
                Read the FAQs
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Continue exploring" title="Related products" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {others.map((p) => {
              const OIcon = p.icon;
              return (
                <Reveal key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <OIcon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-3 font-bold text-primary-950">{p.name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{p.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 group-hover:underline">
                      Explore <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand title="Discuss this for your examination" text="Share your candidate volume, locations, dates and delivery preferences — we will map the right configuration and support model." />
    </>
  );
}
