import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { BreadcrumbsFor } from "@/components/layout/breadcrumbs";
import { buttonClasses } from "@/components/ui/button";
import { NavIcon } from "@/components/ui/nav-icons";

type PageHeroProps = {
  /** Route path — drives the breadcrumb trail. */
  href: string;
  /** Small uppercase kicker, e.g. the parent menu label. */
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Nav icon key from `components/ui/nav-icons` — shown in a soft tile. */
  iconKey?: string;
  /** Overrides the two default CTAs. */
  actions?: ReactNode;
  className?: string;
};

/**
 * The opening hero band of every real page (hubs, contact, legal).
 *
 * Placeholder pages and authored pages share this exact treatment, so a
 * visitor never sees a visual "seam" when a route goes from "content in
 * progress" to real copy.
 */
export function PageHero({
  href,
  eyebrow,
  title,
  description,
  iconKey,
  actions,
  className,
}: PageHeroProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-linear-to-b from-primary-50/80 via-white to-white text-strong ${
        className ?? ""
      }`}
    >
      {/* Ambient layers. `isolate` on the section keeps them in its own
          stacking context so they always paint above the section background
          instead of behind it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,91,245,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,91,245,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/3 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-primary-200/50 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:px-8 lg:pt-20 lg:pb-28">
        <BreadcrumbsFor href={href} className="mb-8" />

        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            {iconKey && (
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary-200 bg-white/80 text-primary-700 shadow-xs backdrop-blur">
                <NavIcon iconKey={iconKey} className="h-5 w-5" />
              </span>
            )}
            <p className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary-700 uppercase backdrop-blur">
              {eyebrow}
            </p>
          </div>

          <h1 className="mt-6 text-4xl leading-[1.08] font-bold text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-body">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {actions ?? (
              <>
                <Link
                  href={siteConfig.cta.href}
                  className={buttonClasses({ variant: "primary", size: "lg" })}
                >
                  {siteConfig.cta.label}
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </Link>
                <Link
                  href="/company/contact"
                  className={buttonClasses({ variant: "secondary", size: "lg" })}
                >
                  Talk to an expert
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-white" />
    </section>
  );
}
