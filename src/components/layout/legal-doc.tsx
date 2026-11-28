import { CalendarClock, ScrollText } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { LEGAL_LAST_UPDATED, type LegalDoc } from "@/lib/legal";

/**
 * Shared renderer for the three legal documents.
 *
 * Sticky table of contents on wide viewports (long documents are read by
 * jumping, not scrolling), prose with a comfortable measure, and the review
 * date visible rather than buried.
 */
export function LegalDocPage({ doc }: { doc: LegalDoc }) {
  const updated = new Date(`${LEGAL_LAST_UPDATED}T00:00:00Z`).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );

  return (
    <>
      <PageHero
        href={`/legal/${doc.slug}`}
        eyebrow="Legal"
        title={doc.title}
        description={doc.description}
        iconKey="scroll-text"
        actions={
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-body">
            <CalendarClock aria-hidden className="h-3.5 w-3.5 text-primary-600" />
            Last reviewed {updated}
          </p>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
          {/* Contents */}
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-xs font-semibold tracking-wide text-muted-text uppercase">
              On this page
            </h2>
            <ul className="mt-4 space-y-2.5 border-l border-line pl-4">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm text-body transition-colors hover:text-primary-700"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Document */}
          <article className="max-w-3xl">
            <Reveal>
              <p className="text-lg leading-8 text-pretty text-body">
                {doc.intro}
              </p>
            </Reveal>

            <div className="mt-10 space-y-12">
              {doc.sections.map((section, index) => (
                <Reveal key={section.id} delay={index * 0.03}>
                  <section id={section.id} className="scroll-mt-28">
                    <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-strong sm:text-2xl">
                      <ScrollText
                        aria-hidden
                        className="h-4.5 w-4.5 shrink-0 text-primary-500"
                      />
                      {section.heading}
                    </h2>

                    <div className="mt-4 space-y-4">
                      {section.paragraphs?.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="text-sm leading-7 text-pretty text-body sm:text-base"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet.slice(0, 40)}
                            className="flex gap-3 text-sm leading-7 text-body sm:text-base"
                          >
                            <span
                              aria-hidden
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                </Reveal>
              ))}
            </div>

            <footer className="mt-14 border-t border-line pt-6">
              <p className="text-xs leading-6 text-muted-text">
                This document was last reviewed on {updated}. It does not
                constitute legal advice; engage your own counsel before relying
                on it for a regulated examination.
              </p>
            </footer>
          </article>
        </div>
      </div>
    </>
  );
}
