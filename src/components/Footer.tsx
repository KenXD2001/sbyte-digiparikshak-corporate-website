import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Header";
import { products, site, solutions } from "@/lib/site";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed">
              {site.description} A unit of {site.legalName}, supporting the complete examination
              lifecycle across India — with a focus on integrity, compliance, and operational reliability.
            </p>
            <address className="mt-7 space-y-3 text-[0.95rem] not-italic">
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden />
                <span>
                  {site.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block py-0.5 hover:text-white">{p}</a>
                  ))}
                </span>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden />
                <a href={`mailto:${site.email}`} className="block py-1.5 hover:text-white">{site.email}</a>
              </p>
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden />
                <span>
                  <span className="font-semibold text-white">Registered office</span>
                  <span className="block">{site.registeredOffice.join(", ")}</span>
                  <span className="mt-2 font-semibold text-white">Office</span>
                  <span className="block">{site.office.join(", ")}</span>
                </span>
              </p>
            </address>
          </div>

          <nav aria-label="Solutions" className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">Solutions</h2>
            <ul className="mt-4 space-y-0.5 text-[0.95rem]">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="block py-1.5 transition-colors hover:text-white">{s.title}</Link>
                </li>
              ))}
              <li><Link href="/process" className="block py-1.5 transition-colors hover:text-white">Our process</Link></li>
            </ul>
          </nav>

          <nav aria-label="Products" className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">Products</h2>
            <ul className="mt-4 space-y-0.5 text-[0.95rem]">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="block py-1.5 transition-colors hover:text-white">{p.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">Company</h2>
            <ul className="mt-4 space-y-0.5 text-[0.95rem]">
              <li><Link href="/about" className="block py-1.5 hover:text-white">About us</Link></li>
              <li><Link href="/sectors" className="block py-1.5 hover:text-white">Sectors we serve</Link></li>
              <li><Link href="/faq" className="block py-1.5 hover:text-white">FAQs</Link></li>
              <li><Link href="/contact" className="block py-1.5 hover:text-white">Contact</Link></li>
              <li><Link href="/request-demo" className="block py-1.5 hover:text-white">Request a demo</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-7 text-[0.88rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy" className="block py-1.5 hover:text-white">Privacy policy</Link>
            <Link href="/terms" className="block py-1.5 hover:text-white">Terms of use</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
