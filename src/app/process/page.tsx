import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, PageHero, btnPrimary, btnSecondary } from "@/components/ui";
import { lifecycle } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How Digi Parikshak runs an examination — pre-examination registration, during-examination delivery and monitoring, post-examination evaluation and results.",
};

export default function Process() {
  return (
    <>
      <PageHero
        crumb="Process"
        title="From first application to published result."
        lede="An examination is a sequence, and sequence is where programmes break. Here is how Digi Parikshak runs each stage — connected by one candidate record throughout."
      />

      <section>
        <Container className="py-16 lg:py-20">
          <ol className="relative space-y-14 border-l-2 border-line pl-8 sm:pl-12">
            {lifecycle.map((s, i) => (
              <li key={s.title} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[2.95rem] top-1 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[0.85rem] font-extrabold text-white ring-4 ring-paper sm:-left-[4.35rem]"
                >
                  {s.step}
                </span>
                <Reveal>
                  <h2 className="text-[clamp(1.5rem,2.4vw,2rem)]">{s.title}</h2>
                  <p className="mt-3 max-w-[65ch] leading-relaxed text-body">{s.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${s.title} includes`}>
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full bg-brand-tint px-4 py-2 text-[0.92rem] font-semibold text-brand-deep">
                        {p}
                      </li>
                    ))}
                  </ul>
                  {i === 0 && (
                    <p className="mt-5 max-w-[65ch] leading-relaxed text-body">
                      Registration data captured here — including biometric enrolment where the programme requires it —
                      becomes the identity record carried into exam day and results.
                    </p>
                  )}
                  {i === 2 && (
                    <p className="mt-5 max-w-[65ch] leading-relaxed text-body">
                      Evaluation feeds the same record: OMR response capture, score processing, and publication
                      produce an auditable trail from answer sheet to declared result.
                    </p>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <div className="mt-16 flex flex-wrap gap-3 border-t border-line pt-10">
              <Link href="/request-demo" className={btnPrimary}>Plan your examination</Link>
              <Link href="/solutions" className={btnSecondary}>See delivery modes</Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand title="Every stage, one accountable team." />
    </>
  );
}
