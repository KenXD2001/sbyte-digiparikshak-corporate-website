import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, FaqList, btnPrimary, btnSecondary } from "@/components/ui";
import { faqs, lifecycle, products, sectors, site, solutions } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
};

/** Answer-sheet visual: the subject matter itself, drawn as a diagram. */
function OmrSheet() {
  const rows = Array.from({ length: 6 }, (_, r) => r);
  const filled: Record<string, number[]> = { 0: [1], 1: [2], 2: [0], 3: [3], 4: [1], 5: [2] };
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-paper shadow-[0_24px_55px_-22px_rgba(14,27,51,0.35)]" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="text-[0.8rem] font-bold tracking-wide text-ink">ANSWER SHEET</span>
        <span className="rounded bg-brand-tint px-2 py-0.5 text-[0.75rem] font-bold text-brand-deep">Digi OMR</span>
      </div>
      <div className="space-y-3.5 px-5 py-5">
        {rows.map((r) => (
          <div key={r} className="flex items-center gap-3">
            <span className="w-6 text-[0.75rem] font-semibold text-muted">Q{r + 1}</span>
            {[0, 1, 2, 3].map((c) => (
              <span
                key={c}
                className={`flex h-6 w-6 items-center justify-center rounded-full border text-[0.65rem] font-bold ${
                  filled[r].includes(c)
                    ? "border-brand bg-brand text-white"
                    : "border-[#c4d0e2] text-muted"
                }`}
              >
                {"ABCD"[c]}
              </span>
            ))}
            <span className="ml-auto h-px flex-1 bg-line/70" />
          </div>
        ))}
      </div>
      <div className="scan-line absolute left-0 right-0 h-[3px] bg-brand shadow-[0_0_14px_2px_rgba(36,106,244,0.55)]" />
      <div className="border-t border-line px-5 py-3 text-[0.8rem] font-medium text-muted">
        Every marked response, captured as an auditable record.
      </div>
    </div>
  );
}

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[1.05rem] font-semibold text-brand-deep">Examination Management Solutions</p>
              <h1 className="mt-5 text-[clamp(2.6rem,5.2vw,4.3rem)] leading-[1.04]">
                Examinations, run end&nbsp;to&nbsp;end.
              </h1>
              <p className="mt-6 max-w-[58ch] text-[1.18rem] leading-relaxed text-body">
                Digi Parikshak supports the complete examination lifecycle — registration,
                delivery, monitoring, evaluation, and results — for institutions, government
                bodies, and enterprises conducting online, offline, and hybrid exams at scale.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/request-demo" className={btnPrimary}>
                  Request a demo <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <Link href="/solutions" className={btnSecondary}>Explore solutions</Link>
              </div>
              <p className="mt-8 border-t border-line pt-6 text-[0.98rem] text-muted">
                A unit of {site.legalName} · Based in Gurugram, serving programmes
                across India.
              </p>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative">
                <Image
                  src="/images/exam-writing.jpg"
                  alt="A candidate answering a paper-based examination"
                  width={1600}
                  height={1100}
                  priority
                  className="photo-treat aspect-[4/3] w-full rounded-xl object-cover"
                />
                <div className="mt-5 w-full max-w-sm sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:w-[min(19rem,72%)]">
                  <OmrSheet />
                </div>
              </div>
              <p className="mt-5 text-[0.9rem] text-muted sm:mt-16">
                Paper, screen, or both — one programme, one candidate record.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Lifecycle */}
      <section aria-labelledby="lifecycle-heading" className="bg-mist">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 id="lifecycle-heading" className="text-[clamp(1.9rem,3.4vw,2.7rem)]">
                  Every stage of the examination, covered.
                </h2>
                <p className="mt-4 text-[1.08rem] leading-relaxed">
                  Bring us in for the full lifecycle or only where you need support —
                  stages connect through a single candidate record.
                </p>
              </div>
              <Link href="/process" className="link-arrow inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                How the process works <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
            {lifecycle.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="h-full">
                <div className="flex h-full flex-col bg-paper p-7">
                  <span className="text-[0.95rem] font-extrabold tracking-wide text-brand">{s.step}</span>
                  <h3 className="mt-4 text-[1.3rem]">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-body">{s.text}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-[0.92rem] font-medium text-ink">
                    {s.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Delivery modes */}
      <section aria-labelledby="modes-heading">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <h2 id="modes-heading" className="max-w-2xl text-[clamp(1.9rem,3.4vw,2.7rem)]">
              Three ways to deliver. One programme.
            </h2>
          </Reveal>
          <div className="mt-10 border-t border-line">
            {solutions.slice(0, 3).map((s) => (
              <Reveal key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group grid min-h-24 items-center gap-3 border-b border-line py-7 transition-colors hover:bg-mist sm:grid-cols-12 sm:px-4"
                >
                  <span className="text-[1.35rem] font-extrabold text-ink sm:col-span-4">{s.title}</span>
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

      {/* Featured products */}
      <section aria-labelledby="products-heading" className="border-t border-line bg-paper">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="products-heading" className="max-w-xl text-[clamp(1.9rem,3.4vw,2.7rem)]">
                The Digi suite, built for examinations.
              </h2>
              <Link href="/products" className="link-arrow inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                View all products <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 space-y-20">
            {featured.map((p, i) => (
              <div key={p.slug} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Reveal>
                  <Image src={p.image} alt={p.imageAlt} width={1600} height={1200} loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="photo-treat aspect-[4/3] w-full rounded-xl object-cover" />
                </Reveal>
                <Reveal delay={100}>
                  <p className="text-[0.95rem] font-bold text-brand-deep">Product</p>
                  <h3 className="mt-3 text-[clamp(1.7rem,2.8vw,2.3rem)]">{p.title}</h3>
                  <p className="mt-4 max-w-[58ch] text-[1.08rem] leading-relaxed text-body">{p.intro[0]}</p>
                  <Link href={`/products/${p.slug}`} className="link-arrow mt-6 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                    About {p.title} <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Sectors */}
      <section aria-labelledby="sectors-heading" className="bg-mist">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12">
              <h2 id="sectors-heading" className="text-[clamp(1.9rem,3.4vw,2.7rem)] lg:col-span-5">
                Built for the institutions that examine India.
              </h2>
              <p className="max-w-[60ch] text-[1.08rem] leading-relaxed lg:col-span-7">
                Each sector examines differently — volumes, regulations, and candidate
                realities differ. Digi Parikshak programmes are configured around the
                sector, not forced into a single template.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <Link key={s.slug} href={`/sectors#${s.slug}`} className="group bg-paper p-7 transition-colors hover:bg-brand-tint/60">
                <h3 className="text-[1.2rem]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-body">{s.text}</p>
                <span className="mt-5 flex items-center gap-1.5 font-bold text-brand-deep">
                  Sector details <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-heading">
        <Container className="py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 id="principles-heading" className="text-[clamp(1.9rem,3.4vw,2.7rem)]">
                Integrity is an operating principle, not a claim.
              </h2>
              <p className="mt-6 max-w-[62ch] text-[1.08rem] leading-relaxed text-body">
                An examination result is only worth what its process can prove. How
                candidates were registered, verified, monitored, and evaluated should
                be reconstructable — sheet by sheet, candidate by candidate.
              </p>
              <blockquote className="mt-8 border-l-4 border-brand pl-6 font-serif text-[1.3rem] italic leading-snug text-ink">
                “We support the complete exam lifecycle — from registration and delivery
                to monitoring, evaluation, and results.”
              </blockquote>
              <Link href="/about" className="link-arrow mt-8 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                About Digi Parikshak <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Reveal>
            <div className="lg:col-span-6">
              <dl className="divide-y divide-line border-y border-line">
                {[
                  ["Integrity", "Identity verification, secure handling, and auditable evaluation records — designed in, not bolted on."],
                  ["Compliance", "Processes built for examination programmes that answer to authorities, institutions, and candidates."],
                  ["Operational reliability", "One accountable team across registration, delivery, and results — so hand-offs never become gaps."],
                ].map(([t, d], i) => (
                  <Reveal key={t} delay={i * 80} className="py-7">
                    <dt className="text-[1.25rem] font-extrabold text-ink">{t}</dt>
                    <dd className="mt-2 max-w-[60ch] leading-relaxed text-body">{d}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ preview */}
      <section aria-labelledby="faq-heading" className="border-t border-line bg-mist">
        <Container className="py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 id="faq-heading" className="text-[clamp(1.9rem,3vw,2.4rem)]">Questions, answered plainly.</h2>
              <Link href="/faq" className="link-arrow mt-6 inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-deep">
                Read all FAQs <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={100}>
              <FaqList items={faqs.slice(0, 3)} />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
