import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { buttonClasses } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative bg-white px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-primary-100 bg-linear-to-br from-primary-50 via-white to-primary-50 px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          {/* Parallax glow layers */}
          <Parallax distance={14} className="pointer-events-none absolute inset-0">
            <div
              aria-hidden
              className="absolute -top-24 -right-16 h-96 w-96 rounded-full bg-primary-200/40 blur-[100px]"
            />
          </Parallax>
          <Parallax distance={20} direction="down" className="pointer-events-none absolute inset-0">
            <div
              aria-hidden
              className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-primary-100/60 blur-[110px]"
            />
          </Parallax>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(29,91,245,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,91,245,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />

          <Reveal className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-balance text-strong sm:text-4xl">
                Ready to run your next examination with confidence?
              </h2>
              <p className="mt-4 text-lg leading-8 text-pretty text-body">
                Tell us about your exam and we&apos;ll map the right solution —
                schedule, scale, security and support included.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/request-demo"
                className={buttonClasses({ variant: "primary", size: "lg" })}
              >
                Get a Demo
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </Link>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
                className={buttonClasses({ variant: "secondary", size: "lg" })}
              >
                <Phone aria-hidden className="h-4 w-4" />
                {siteConfig.contact.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
