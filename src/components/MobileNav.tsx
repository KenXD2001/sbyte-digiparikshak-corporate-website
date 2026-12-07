"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

/**
 * Mobile navigation as a small client island so it can close on route
 * change (the layout stays mounted during soft navigation, which a native
 * <details> cannot detect) and on Escape.
 */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on navigation: adjust state during render when the route changes
  // (layout stays mounted across soft navigations).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-ink hover:bg-mist"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
      </button>

      {open && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile"
          className="absolute right-0 top-full mt-2 max-h-[78vh] w-[min(20rem,90vw)] overflow-y-auto rounded-xl border border-line bg-paper p-3 shadow-[0_18px_45px_-18px_rgba(14,27,51,0.35)]"
        >
          {nav.map((item) => (
            <div key={item.href} className="py-1">
              <Link href={item.href} className="block rounded-lg px-3 py-2.5 font-bold text-ink hover:bg-mist">
                {item.label}
              </Link>
              {item.links.length > 0 && (
                <ul className="mb-1 ml-3 border-l border-line pl-3">
                  {item.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="block rounded-md px-2 py-2 text-[0.95rem] text-body hover:bg-brand-tint hover:text-brand-deep">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link
            href="/request-demo"
            className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 font-bold text-white hover:bg-brand-deep"
          >
            Request a demo <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href={`tel:${site.phones[0].replace(/\s/g, "")}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-3 font-semibold text-ink hover:border-brand hover:text-brand-deep"
            >
              <Phone className="h-4 w-4" aria-hidden /> Call us
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-3 font-semibold text-ink hover:border-brand hover:text-brand-deep"
            >
              <Mail className="h-4 w-4" aria-hidden /> Email
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
