import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { nav, site } from "@/lib/site";
import MobileNav from "./MobileNav";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src="/logos/logo-only-default.png"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0"
        priority
      />
      <span className="leading-none">
        <span className={`block text-[1.05rem] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
          digi parikshak
        </span>
        <span className={`mt-1 block text-[0.68rem] font-semibold ${dark ? "text-white/70" : "text-muted"}`}>
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-[1240px] items-center justify-between gap-4 px-5 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.links.length > 0 ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center gap-1.5 rounded-lg px-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-mist hover:text-brand-deep"
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4 text-muted transition-transform duration-200 group-hover:rotate-180" aria-hidden />
                </Link>
                <div className="invisible absolute left-0 top-full w-72 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <ul className="overflow-hidden rounded-xl border border-line bg-paper py-2 shadow-[0_18px_45px_-18px_rgba(14,27,51,0.28)]">
                    {item.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="block px-5 py-2.5 text-[0.94rem] font-medium text-body transition-colors hover:bg-brand-tint hover:text-brand-deep"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center rounded-lg px-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-mist hover:text-brand-deep"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phones[0].replace(/\s/g, "")}`}
            className="hidden min-h-11 items-center px-3 text-[0.95rem] font-semibold text-body hover:text-brand-deep xl:flex"
          >
            {site.phones[0]}
          </a>
          <Link
            href="/request-demo"
            className="link-arrow hidden min-h-11 items-center gap-2 rounded-lg bg-brand px-5 text-[0.95rem] font-bold text-white transition-colors hover:bg-brand-deep sm:inline-flex"
          >
            Request a demo
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
