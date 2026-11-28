"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";
// The global error boundary replaces the root layout, so it has to bring its
// own document and styles.
import "./globals.css";

/**
 * Last-resort error boundary.
 *
 * `error.tsx` only wraps the segment below its layout, so a failure inside the
 * root layout itself would otherwise produce Next's unstyled default page.
 * This component restores the brand shell — document, fonts, palette — and
 * offers a real recovery path (retry, or home).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <section className="relative isolate overflow-hidden bg-linear-to-b from-primary-50/80 via-white to-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,91,245,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,91,245,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/3 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-primary-200/50 blur-[110px]"
          />

          <div className="relative mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-danger-200 bg-danger-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-danger-700 uppercase">
              Something went wrong
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance text-strong sm:text-5xl">
              This page could not be displayed
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-body">
              The error has been logged. Try the page again, or head back to the
              homepage — the rest of the site is unaffected.
            </p>
            {error.digest && (
              <p className="mt-4 font-mono text-xs text-faint">
                Reference: {error.digest}
              </p>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-600 px-7 text-sm font-semibold text-white shadow-sm shadow-primary-600/25 transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <RefreshCw aria-hidden className="h-4 w-4" />
                Try again
              </button>
              <Link
                href="/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-7 text-sm font-semibold text-strong transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Back to homepage
              </Link>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
