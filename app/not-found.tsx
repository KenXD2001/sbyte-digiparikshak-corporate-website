import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for could not be found on the Digi Parikshak website.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-blueprint">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center lg:py-32">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
          <Compass className="h-7 w-7" aria-hidden />
        </span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-primary-700">404</p>
        <h1 className="mt-3 text-balance text-4xl font-bold tracking-[-0.02em] text-primary-950 sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
          The address may have moved, or the page may no longer exist. Explore our products and
          solutions, or get in touch with the team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
          >
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-12 items-center rounded-lg border border-primary-200 bg-white px-6 py-3 font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-50"
          >
            Browse products
          </Link>
        </div>
      </div>
    </section>
  );
}
