import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { company, products, services, solutions } from "@/lib/content";

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/partner", label: "Partner with us" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQs" },
];

const socials = [
  { label: "LinkedIn", href: company.linkedin },
  { label: "X", href: company.x },
  { label: "WhatsApp", href: company.whatsapp },
];

const legalLinks = [
  { href: "/contact", label: "Request a demo" },
  { href: "/faq", label: "FAQs" },
  { href: "/partner", label: "Partner with us" },
  { href: "/careers", label: "Careers" },
];

const headingClass = "text-base font-bold text-white";
const linkClass =
  "inline-flex min-h-10 items-center text-[0.95rem] text-white/85 transition-colors hover:text-white hover:underline hover:underline-offset-4";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="overflow-hidden bg-primary-950 text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr_0.9fr]">
          {/* Brand: logo, offices, contact, socials (Instructure footer col 1) */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo-mark.png"
                alt=""
                width={40}
                height={39}
                className="h-10 w-10 object-contain brightness-0 invert"
              />
              <span className="text-xl font-bold tracking-tight text-white">Digi Parikshak</span>
            </Link>

            <div className="mt-8 space-y-5 text-sm leading-relaxed text-white/75">
              <p>
                <span className="font-semibold text-white">Registered office</span>
                <br />
                {company.registeredOffice}
              </p>
              <p>
                <span className="font-semibold text-white">Office</span>
                <br />
                {company.office}
              </p>
              <p className="space-y-1.5">
                <a
                  href={`mailto:${company.email}`}
                  className="flex min-h-10 items-center gap-2 text-white/85 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary-300" aria-hidden />
                  {company.email}
                </a>
                <span className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden />
                  <span>
                    <a href={company.phoneHref1} className="hover:text-white hover:underline hover:underline-offset-4">
                      {company.phones[0]}
                    </a>
                    {" · "}
                    <a href={company.phoneHref2} className="hover:text-white hover:underline hover:underline-offset-4">
                      {company.phones[1]}
                    </a>
                    <span className="block text-white/60">{company.hours}</span>
                  </span>
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-primary-300"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Products">
            <h2 className={headingClass}>Products</h2>
            <ul className="mt-4 space-y-1">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Solutions">
            <h2 className={headingClass}>Solutions</h2>
            <ul className="mt-4 space-y-1">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-4 space-y-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className={headingClass}>Company</h2>
            <ul className="mt-4 space-y-1">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-white hover:underline hover:underline-offset-4"
            >
              Request a demo
            </Link>
          </nav>
        </div>

        {/* Utility/legal row + copyright (centered, Instructure pattern) */}
        <div className="mt-16 lg:mt-20">
          <nav aria-label="Footer utility">
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/70">
              {legalLinks.map((l, i) => (
                <li key={l.label} className="flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden className="text-white/35">
                      |
                    </span>
                  )}
                  <Link
                    href={l.href}
                    className="inline-flex min-h-10 items-center transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-3 text-center text-sm text-white/70">
            ©{year} {company.legalName} All rights reserved.
          </p>
        </div>
      </div>

      {/* Giant cropped wordmark */}
      <div aria-hidden className="mt-10 select-none overflow-hidden lg:mt-14">
        <p className="translate-y-[24%] whitespace-nowrap text-center text-[14.2vw] font-extrabold leading-[0.85] tracking-[-0.03em] text-primary-900">
          Digi Parikshak
        </p>
      </div>
    </footer>
  );
}
