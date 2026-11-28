import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, Home, Search } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you are looking for has moved or does not exist. Explore Digi Parikshak's solutions, products and sectors instead.",
  robots: { index: false, follow: true },
};

const SUGGESTIONS = [
  { label: "Solutions overview", href: "/solutions", icon: Compass },
  { label: "Request a demo", href: "/request-demo", icon: ArrowRight },
  { label: "Client onboarding", href: "/onboarding", icon: ArrowRight },
  { label: "Talk to our team", href: "/company/contact", icon: ArrowRight },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-primary-50/80 via-white to-white text-strong">
      {/* Ambient brand glow + grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/3 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-primary-200/50 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,91,245,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,91,245,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary-700 uppercase">
            <Search className="h-3.5 w-3.5" />
            Error 404
          </p>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            <span className="bg-linear-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              404
            </span>{" "}
            — this page slipped out of the exam hall
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-body">
            The page you are looking for has moved, been renamed, or never
            existed. The good news: the rest of the site is exactly where it
            should be.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/30 transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <Home className="h-4 w-4" />
              Back to homepage
            </Link>
            <Link
              href={siteConfig.cta.href}
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-strong transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {siteConfig.cta.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Suggestions */}
          <div className="mt-14">
            <p className="text-sm font-semibold tracking-wide text-muted-text uppercase">
              Popular destinations
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-sm font-medium text-body shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md hover:shadow-primary-600/5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                      <s.icon className="h-4 w-4" />
                    </span>
                    {s.label}
                    <ArrowLeft className="ml-auto h-4 w-4 -scale-x-100 text-faint transition-all group-hover:translate-x-0.5 group-hover:text-primary-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
