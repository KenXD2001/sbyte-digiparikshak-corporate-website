import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Construction } from "lucide-react";
import { siteConfig, type Crumb, type MenuLink } from "@/lib/site";
import { PageHero } from "@/components/layout/page-hero";
import { NavIcon } from "@/components/ui/nav-icons";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { buttonClasses } from "@/components/ui/button";

type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  trail?: Crumb[];
  /** Short supporting points rendered as a simple pillar grid. */
  highlights?: { title: string; body: string }[];
  /** Nav icon key for this route, shown as a soft tile in the hero. */
  iconKey?: string;
  /** Other pages in the same menu — shown in the side rail. */
  related?: MenuLink[];
  children?: ReactNode;
};

/**
 * Branded "content in progress" page.
 *
 * Every route in the navigation gets one of these so no link in the site map
 * 404s while the real content is being written. It is intentionally styled as
 * a designed section — not a bare "coming soon" — so the site stays presentable
 * during rollout, and it shares its hero with the authored pages so swapping
 * in real copy is a visual no-op.
 */
export function PagePlaceholder({
  eyebrow,
  title,
  description,
  href,
  highlights,
  iconKey,
  related = [],
  children,
}: PagePlaceholderProps) {
  return (
    <>
      <PageHero
        href={href}
        eyebrow={eyebrow}
        title={title}
        description={description || siteConfig.description}
        iconKey={iconKey}
      />

      {/* Body */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {children ?? (
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-warn-200 bg-warn-50 px-3.5 py-1.5 text-xs font-semibold text-warn-700">
                  <Construction className="h-3.5 w-3.5" />
                  Content in progress
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <h2 className="mt-5 text-3xl font-bold text-strong sm:text-4xl">
                  This page is being prepared
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-4 max-w-xl text-base leading-7 text-body">
                  We are finalising the detailed content for this section. In the
                  meantime, our examination specialists can walk you through how
                  Digi Parikshak handles this requirement end to end.
                </p>
              </Reveal>

              {highlights && highlights.length > 0 && (
                <Stagger className="mt-10 grid gap-5 sm:grid-cols-2">
                  {highlights.map((highlight) => (
                    <StaggerItem key={highlight.title}>
                      <div className="h-full rounded-xl border border-line bg-white p-5 shadow-xs shadow-primary-950/5">
                        <h3 className="text-base font-semibold text-strong">
                          {highlight.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-body">
                          {highlight.body}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              )}
            </div>

            {/* Side rail */}
            <Reveal delay={0.12}>
              <aside className="rounded-2xl border border-line bg-subtle p-6 lg:p-7">
                <h2 className="text-sm font-semibold tracking-wide text-strong uppercase">
                  {related.length > 0 ? "Related pages" : "Explore Digi Parikshak"}
                </h2>
                <ul className="mt-5 space-y-3">
                  {(related.length > 0 ? related : siteConfig.navItems).map(
                    (link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-2 text-sm font-medium text-body transition-colors hover:text-primary-700"
                        >
                          {"icon" in link && (
                            <NavIcon
                              iconKey={link.icon}
                              className="h-4 w-4 shrink-0 text-primary-600"
                            />
                          )}
                          <span className="h-px w-0 bg-primary-600 transition-all duration-300 group-hover:w-3" />
                          {link.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="text-sm leading-6 text-body">
                    Already decided and ready to go?
                  </p>
                  <Link
                    href="/onboarding"
                    className={`group mt-3 ${buttonClasses({ variant: "ghost", size: "sm", className: "-ml-4" })}`}
                  >
                    Start client onboarding
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>
        )}
      </section>
    </>
  );
}
