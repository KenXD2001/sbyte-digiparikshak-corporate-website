import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-blueprint border-b border-line bg-surface/60">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <Reveal blur className="max-w-3xl">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-faint">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-primary-300" aria-hidden />}
                    {c.href ? (
                      <Link href={c.href} className="inline-flex min-h-8 items-center hover:text-primary-700 hover:underline">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-ink-2">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-primary-700">{eyebrow}</p>
          <h1 className="mt-3 text-balance text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-primary-950 sm:text-5xl">
            {title}
          </h1>
          {text && <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>}
        </Reveal>
      </div>
    </section>
  );
}
