import Link from "next/link";
import {
  ArrowRight,
  Fingerprint,
  GraduationCap,
  LayoutDashboard,
  MonitorCheck,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Bento grid of the Digi Suite — size-as-hierarchy: the flagship module gets
 * the large tile and the solid icon treatment.
 */
const PRODUCTS = [
  {
    icon: ScanLine,
    name: "Digi OMR",
    blurb: "Optical mark recognition for fast, accurate, auditable paper evaluation.",
    href: "/products/digi-omr",
    tile: "lg:col-span-2 lg:row-span-2",
    featured: true,
  },
  {
    icon: LayoutDashboard,
    name: "Dashboard",
    blurb: "One live view of every exam, centre and candidate.",
    href: "/products/dashboard",
    tile: "lg:col-span-2",
  },
  {
    icon: GraduationCap,
    name: "Digi Verse",
    blurb: "A virtual assessment environment for remote learners.",
    href: "/products/digi-verse",
    tile: "",
  },
  {
    icon: MonitorCheck,
    name: "Digi OSM",
    blurb: "Secure monitoring over every test centre.",
    href: "/products/digi-osm",
    tile: "",
  },
  {
    icon: Sparkles,
    name: "AI Question Creation",
    blurb: "Draft, tag and review question banks faster.",
    href: "/products/ai-question-creation",
    tile: "",
  },
  {
    icon: Fingerprint,
    name: "Biometric Verification",
    blurb: "Face, fingerprint and identity checks before and during every test.",
    href: "/products/biometric-verification",
    tile: "lg:col-span-2",
  },
];

export function ProductBento() {
  return (
    <section id="products" className="relative bg-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="The Digi Suite"
            title="Purpose-built modules for every layer of secure assessment"
            description="Mix and match the modules that fit your examination — each one works standalone and all of them snap into one dashboard."
            action={
              <Link
                href="/products"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-700"
              >
                View all products
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            }
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
          {PRODUCTS.map((product) => (
            <StaggerItem key={product.name} className={`h-full ${product.tile}`}>
              <Link
                href={product.href}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10 ${
                  product.featured ? "border-primary-200" : "border-line"
                }`}
              >
                {/* Hover gradient wash */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary-50/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-linear-to-r from-primary-500 to-primary-700 transition-transform duration-300 group-hover:scale-x-100"
                />

                <span
                  className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white ${
                    product.featured
                      ? "bg-primary-600 text-white"
                      : "bg-primary-50 text-primary-700"
                  }`}
                >
                  <product.icon aria-hidden className="h-5 w-5" />
                </span>

                <h3
                  className={`relative mt-5 font-semibold text-strong ${
                    product.featured ? "text-xl" : "text-base"
                  }`}
                >
                  {product.name}
                </h3>
                <p
                  className={`relative mt-2 flex-1 leading-6 text-body ${
                    product.featured ? "text-base" : "text-sm"
                  }`}
                >
                  {product.blurb}
                </p>

                <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
                  Learn more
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
  );
}
