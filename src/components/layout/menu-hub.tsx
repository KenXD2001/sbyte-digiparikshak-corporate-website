import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NavItem } from "@/lib/site";
import { siteConfig } from "@/lib/site";
import { PageHero } from "@/components/layout/page-hero";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { NavIcon } from "@/components/ui/nav-icons";
import { buttonClasses } from "@/components/ui/button";

/**
 * Menu landing page (Solutions / Products / Sectors / Company).
 *
 * Rendered entirely from `src/data/navigation.json` — the same file that drives
 * the mega menu and the footer — so a hub page can never drift out of sync with
 * the navigation. Adding a link to the JSON adds it here automatically.
 *
 * It is a Server Component: only the motion islands (`Reveal`, `Stagger`)
 * hydrate on the client.
 */
export function MenuHub({ item }: { item: NavItem }) {
  return (
    <>
      <BreadcrumbJsonLd href={item.href} />
      <PageHero
        href={item.href}
        eyebrow={item.label}
        title={item.page.title}
        description={item.page.description}
        actions={
          <Link
            href={item.feature.href}
            className={buttonClasses({ variant: "primary", size: "lg" })}
          >
            {item.feature.ctaLabel}
            <ArrowRight
              aria-hidden
              className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </Link>
        }
      />

      {/* One band per navigation column */}
      {item.columns.map((column, columnIndex) => (
        <section
          key={column.heading}
          aria-labelledby={`${slug(column.heading)}-heading`}
          className={`relative py-16 sm:py-20 ${
            columnIndex % 2 === 0 ? "bg-white" : "bg-subtle"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                as="h2"
                eyebrow={item.label}
                title={
                  <span id={`${slug(column.heading)}-heading`}>
                    {column.heading}
                  </span>
                }
              />
            </Reveal>

            <Stagger
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              gap={0.07}
            >
              {column.links.map((link) => (
                <StaggerItem key={link.href} className="h-full">
                  <Link
                    href={link.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-linear-to-r from-primary-500 to-primary-700 transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                      <NavIcon iconKey={link.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-strong">
                      {link.label}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-6 text-body">
                      {link.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
                      Explore
                      <ArrowRight
                        aria-hidden
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      ))}

      {/* Feature / routing band */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-primary-100 bg-linear-to-br from-primary-50 via-white to-primary-50 px-6 py-12 sm:px-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full bg-primary-200/40 blur-[100px]"
              />
              <div className="relative max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-primary-700 uppercase">
                  {item.feature.eyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance text-strong sm:text-3xl">
                  {item.feature.title}
                </h2>
                <p className="mt-4 text-base leading-7 text-pretty text-body">
                  {item.feature.description}
                </p>
                <Link
                  href={item.feature.href}
                  className={`group mt-7 ${buttonClasses({ variant: "primary", size: "md" })}`}
                >
                  {item.feature.ctaLabel}
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing conversion band — same design as the homepage CTA */}
      <ClosingCta />
    </>
  );
}

function ClosingCta() {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-line bg-subtle px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold tracking-tight text-balance text-strong sm:text-3xl">
            Not sure where your examination fits?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-pretty text-body">
            Share your candidate volume, sectors and timelines — our examination
            specialists will recommend the right delivery and security model.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/request-demo"
              className={buttonClasses({ variant: "primary", size: "md" })}
            >
              {siteConfig.cta.label}
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </Link>
            <Link
              href="/onboarding"
              className={buttonClasses({ variant: "secondary", size: "md" })}
            >
              Start client onboarding
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
