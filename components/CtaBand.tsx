import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { company } from "@/lib/content";
import Reveal from "./Reveal";

export default function CtaBand({
  title = "Discuss your examination requirements",
  text = "Tell us what you need to deliver, secure or evaluate — candidate volume, locations, dates and formats. We will help identify the products and services that fit.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-blueprint border-y border-line bg-primary-50/60">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-[-0.02em] text-primary-950 sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
            >
              Request a demo
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={company.phoneHref1}
              className="inline-flex items-center gap-2 rounded-lg border border-primary-200 bg-white px-6 py-3 text-base font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-50"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {company.phones[0]}
            </a>
          </div>
          <p className="mt-4 text-sm text-faint">
            {company.hours} · {company.email}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
