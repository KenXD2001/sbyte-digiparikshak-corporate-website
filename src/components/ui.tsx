import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { products, solutions, type Detail } from "@/lib/site";
import Reveal from "./Reveal";

export const btnPrimary =
  "link-arrow inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand px-6 text-[1rem] font-bold text-white transition-colors hover:bg-brand-deep";
export const btnSecondary =
  "inline-flex min-h-12 items-center gap-2 rounded-lg border border-line bg-paper px-6 text-[1rem] font-bold text-ink transition-colors hover:border-brand hover:text-brand-deep";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1240px] px-5 lg:px-8 ${className}`}>{children}</div>;
}

export function PageHero({
  title,
  lede,
  crumb,
}: {
  title: string;
  lede: string;
  crumb: string;
}) {
  return (
    <section className="border-b border-line bg-mist">
      <Container className="py-14 lg:py-20">
        <p className="text-[0.92rem] font-semibold text-muted">
          <Link href="/" className="inline-flex min-h-8 items-center hover:text-brand-deep">Home</Link>
          <span aria-hidden className="mx-2 text-muted/50">/</span>
          <span aria-current="page" className="text-ink">{crumb}</span>
        </p>
        <h1 className="mt-5 max-w-3xl text-[clamp(1.85rem,3.2vw,2.6rem)]">{title}</h1>
        <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-body">{lede}</p>
      </Container>
    </section>
  );
}

export function CtaBand({
  title = "Tell us about your next examination.",
  text = "Share your candidate volume, delivery modes, and timeline — we will recommend the right model and walk you through the platform.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy">
      <Container className="py-16 lg:py-20">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] text-white">{title}</h2>
              <p className="mt-4 text-[1.08rem] leading-relaxed text-white/75">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/request-demo"
                className="link-arrow inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 text-[1rem] font-bold text-navy transition-colors hover:bg-brand-tint"
              >
                Request a demo <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center rounded-lg border border-white/35 px-6 text-[1rem] font-bold text-white transition-colors hover:bg-white/10"
              >
                Talk to the team
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="faq-item group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[1.08rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="faq-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-brand" aria-hidden>
              <Plus className="h-5 w-5" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Shared layout for solution and product detail pages. */
export function DetailLayout({ item }: { item: Detail }) {
  return (
    <>
      <section className="border-b border-line">
        <Container className="grid gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="text-[0.92rem] font-semibold capitalize text-muted">
              {item.kind === "solution" ? (
                <Link href="/solutions" className="hover:text-brand-deep">Solutions</Link>
              ) : (
                <Link href="/products" className="hover:text-brand-deep">Products</Link>
              )}
              <span aria-hidden className="mx-2">/</span>
              <span aria-current="page" className="text-ink">{item.title}</span>
            </p>
            <h1 className="mt-6 text-[clamp(2.1rem,4vw,3.2rem)]">{item.title}</h1>
            <p className="mt-5 text-[1.2rem] font-medium leading-relaxed text-ink">{item.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-demo" className={btnPrimary}>
                Request a demo <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Link href="/contact" className={btnSecondary}>Talk to an expert</Link>
            </div>
            <dl className="mt-10 space-y-4 border-t border-line pt-7 text-[0.98rem]">
              <div>
                <dt className="font-bold text-ink">Who it is for</dt>
                <dd className="mt-1 leading-relaxed">{item.whoFor}</dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Where it sits in the examination lifecycle</dt>
                <dd className="mt-1">{item.lifecycle}</dd>
              </div>
            </dl>
          </div>
          <Reveal>
            <Image
              src={item.image}
              alt={item.imageAlt}
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="photo-treat aspect-[4/3] w-full rounded-xl object-cover"
            />
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)]">About {item.title}</h2>
            {item.intro.map((p, i) => (
              <p key={i} className="mt-5 max-w-[65ch] leading-relaxed text-body">{p}</p>
            ))}
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-[1.3rem]">What is covered</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {item.includes.map((inc) => (
                <li key={inc} className="flex items-baseline gap-3 py-4 font-medium text-ink">
                  <span aria-hidden className="h-2 w-2 shrink-0 translate-y-[-2px] rounded-full bg-brand" />
                  {inc}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Related items={item} />
      <CtaBand />
    </>
  );
}

function Related({ items: current }: { items: Detail }) {
  const pool = current.kind === "product" ? products : solutions;
  const related = pool.filter((p) => p.slug !== current.slug).slice(0, 3);
  const base = current.kind === "product" ? "/products" : "/solutions";
  return (
    <section aria-labelledby="related-heading" className="border-t border-line bg-mist">
      <Container className="py-16 lg:py-20">
        <Reveal>
          <h2 id="related-heading" className="text-[clamp(1.5rem,2.4vw,2rem)]">
            Related {current.kind === "product" ? "products" : "solutions"}
          </h2>
        </Reveal>
        <div className="mt-8 border-t border-line">
          {related.map((r) => (
            <Reveal key={r.slug}>
              <Link
                href={`${base}/${r.slug}`}
                className="group grid items-center gap-2 border-b border-line py-6 transition-colors hover:bg-paper sm:grid-cols-12 sm:px-4"
              >
                <span className="text-[1.2rem] font-extrabold text-ink sm:col-span-4">{r.title}</span>
                <span className="leading-relaxed text-body sm:col-span-6">{r.lede}</span>
                <span className="flex items-center gap-2 font-bold text-brand-deep sm:col-span-2 sm:justify-end">
                  Explore <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
