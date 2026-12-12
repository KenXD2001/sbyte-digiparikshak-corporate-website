"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Compass,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { company, products, services, solutions } from "@/lib/content";

type MenuId = "products" | "solutions" | "services" | "company";
const menuOrder: MenuId[] = ["products", "solutions", "services", "company"];

type MenuItem = { href: string; name: string; desc: string; icon: LucideIcon };
type MenuGroup = { heading: string; items: MenuItem[] };
type MenuConfig = {
  label: string;
  groups: MenuGroup[];
  featured: MenuItem;
  blurb: string;
  viewAllHref: string;
  viewAllLabel: string;
  mobileAll?: { label: string; href: string };
};

// Short nav subtitles (<= ~60 chars) so they always fit in two lines untruncated.
// Featured cards omit navDesc and keep the full description.
const productItem = (slug: string, navDesc?: string): MenuItem => {
  const p = products.find((x) => x.slug === slug)!;
  return { href: `/products/${p.slug}`, name: p.name, desc: navDesc ?? p.short, icon: p.icon };
};
const solutionItem = (slug: string, navDesc?: string): MenuItem => {
  const s = solutions.find((x) => x.slug === slug)!;
  return { href: `/solutions/${s.slug}`, name: s.name, desc: navDesc ?? s.short, icon: s.icon };
};
const serviceItem = (slug: string, navDesc?: string): MenuItem => {
  const s = services.find((x) => x.slug === slug)!;
  return { href: `/services#${s.slug}`, name: s.title, desc: navDesc ?? s.text, icon: s.icon };
};

const companyItems = {
  about: { href: "/about", name: "About us", desc: "Examination technology backed by operations support.", icon: Compass },
  careers: { href: "/careers", name: "Careers", desc: "Join the team building secure examinations.", icon: Briefcase },
  partner: { href: "/partner", name: "Partner with us", desc: "Centres, technology, content and institutions.", icon: Users },
  faq: { href: "/faq", name: "FAQs", desc: "Delivery, evaluation, proctoring and pricing answers.", icon: MessageCircle },
  contact: { href: "/contact", name: "Contact us", desc: "Request a demo or discuss your examination.", icon: Mail },
} satisfies Record<string, MenuItem>;

const menuConfig: Record<MenuId, MenuConfig> = {
  products: {
    label: "Products",
    groups: [
      { heading: "Delivery modes", items: [productItem("online-examinations", "Secure internet-based exams with lockdown & mock tests."), productItem("lan-pxe-cbt", "Offline LAN exams — no internet needed during the test."), productItem("hybrid-test", "Online or local-server delivery, per centre or batch.")] },
      { heading: "Evaluation & papers", items: [productItem("digi-omr", "Automated scoring of objective answer sheets."), productItem("digi-osm", "Masked, annotated marking of descriptive scripts."), productItem("ai-question-paper-generator", "Syllabus-aligned papers, faculty-reviewed before export.")] },
      { heading: "Security & verification", items: [productItem("ai-proctoring", "AI + human proctoring with secure-browser lockdown."), productItem("biometric-verification", "Fingerprint, iris & live-photo attendance.")] },
    ],
    featured: productItem("hybrid-test"),
    blurb: "Delivery, proctoring, evaluation and verification — engage one product or combine them.",
    viewAllHref: "/products",
    viewAllLabel: "View all products",
    mobileAll: { label: "All products", href: "/products" },
  },
  solutions: {
    label: "Solutions",
    groups: [
      { heading: "Education", items: [solutionItem("schools", "Term exams, admissions & scholarships, end to end."), solutionItem("universities-colleges", "Entrance, semester & remote-programme exams."), solutionItem("coaching-test-prep", "Mock tests & series across every batch.")] },
      { heading: "Organisations", items: [solutionItem("government-psu", "Secure multi-city recruitment & certification exams."), solutionItem("corporate", "Hiring, learning & certification assessments."), solutionItem("recruitment-campus-hiring", "Registration to selection in one workflow.")] },
    ],
    featured: solutionItem("government-psu"),
    blurb: "Examinations shaped around candidate locations, infrastructure and delivery requirements.",
    viewAllHref: "/solutions",
    viewAllLabel: "View all solutions",
    mobileAll: { label: "All solutions", href: "/solutions" },
  },
  services: {
    label: "Services",
    groups: [
      { heading: "Exam-day operations", items: [serviceItem("biometric-verification", "Fingerprint & iris attendance at the centre."), serviceItem("cctv-control-room", "Live multi-centre monitoring & incident tracking."), serviceItem("manpower-centre-operations", "Invigilators, operators & exam-day staffing."), serviceItem("frisking-entry-management", "Entry-gate checks with compliant staffing.")] },
      { heading: "Registration & support", items: [serviceItem("candidate-registration", "Structured onboarding & exam-wise registration."), serviceItem("one-time-registration", "One verified profile for every exam."), serviceItem("exam-day-technical-support", "Centre readiness, mock drills & escalation.")] },
      { heading: "Evaluation processing", items: [serviceItem("omr-scanning-processing", "Scanned OMR scoring with validated keys."), serviceItem("on-screen-marking", "Digital marking with moderation & audit trail.")] },
    ],
    featured: serviceItem("biometric-verification"),
    blurb: "Modular examination operations — select the services you need, or combine them end to end.",
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    mobileAll: { label: "All services", href: "/services" },
  },
  company: {
    label: "Company",
    groups: [
      { heading: "Company", items: [companyItems.about, companyItems.careers, companyItems.partner] },
      { heading: "Support", items: [companyItems.faq, companyItems.contact] },
    ],
    featured: companyItems.about,
    blurb: "Secure examination technology backed by coordinated operations support.",
    viewAllHref: "/contact",
    viewAllLabel: "Request a demo",
  },
};

// Ramp-style viewport/content easings.
const VIEWPORT_EASE: [number, number, number, number] = [0.45, 0.05, 0.55, 0.95];
const CONTENT_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

function MegaContent({ menuId, currentPath }: { menuId: MenuId; currentPath: string }) {
  const cfg = menuConfig[menuId];
  const FeaturedIcon = cfg.featured.icon;
  return (
    <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
      <div className="flex gap-10">
        <div
          className={`grid flex-1 gap-x-10 gap-y-6 sm:grid-cols-2 ${
            cfg.groups.length === 3 ? "xl:grid-cols-3" : "xl:grid-cols-2"
          }`}
        >
          {cfg.groups.map((group) => (
            <div key={group.heading}>
              <h3 className="border-b border-line pb-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-faint">
                {group.heading}
              </h3>
              <ul className="mt-1.5 space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const current = item.href === currentPath;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        className={`group -mx-2.5 flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-primary-50 ${current ? "bg-primary-50" : ""}`}
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700 ring-1 ring-primary-100 transition-colors group-hover:bg-white">
                          <Icon className="h-4 w-4" aria-hidden />
                        </span>
                        <span>
                          <span className={`block text-[0.95rem] font-medium leading-snug ${current ? "text-primary-700" : "text-primary-950"}`}>
                            {item.name}
                          </span>
                          <span className="line-clamp-2 text-[0.8125rem] leading-snug text-muted">{item.desc}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <aside className="hidden w-64 shrink-0 border-l border-line pl-8 xl:block">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-faint">Featured</p>
          <Link href={cfg.featured.href} className="group mt-5 block">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100 transition-colors group-hover:bg-primary-100">
              <FeaturedIcon className="h-5 w-5" aria-hidden />
            </span>
            <span className="mt-4 block text-lg font-semibold leading-snug text-primary-950 group-hover:text-primary-700">
              {cfg.featured.name}
            </span>
            <span className="mt-2 line-clamp-3 block text-sm leading-snug text-muted">{cfg.featured.desc}</span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
              Explore
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </aside>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-4">
        <p className="text-sm text-muted">{cfg.blurb}</p>
        <Link
          href={cfg.viewAllHref}
          className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-700 hover:underline"
        >
          {cfg.viewAllLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [renderedMenu, setRenderedMenu] = useState<MenuId | null>(null);
  const [slideDir, setSlideDir] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const contentRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const viewportHeight = useMotionValue(0);
  // Page scroll-progress bar (spring-smoothed, per Motion's canonical pattern).
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Reset open menus on navigation (render-adjust pattern, avoids effects).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setPinned(false);
    setOpenMenu(null);
  }

  // Keep the rendered panel in sync with intent, and remember travel direction
  // so switching menus slides content in from the direction of movement.
  const [prevOpenMenu, setPrevOpenMenu] = useState<MenuId | null>(null);
  if (prevOpenMenu !== openMenu) {
    if (openMenu && prevOpenMenu && prevOpenMenu !== openMenu) {
      setSlideDir(menuOrder.indexOf(openMenu) > menuOrder.indexOf(prevOpenMenu) ? 1 : -1);
    } else if (openMenu) {
      setSlideDir(0);
    }
    setPrevOpenMenu(openMenu);
    if (openMenu) setRenderedMenu(openMenu);
  }

  const clearOpenTimer = useCallback(() => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeMenu = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    setPinned(false);
    setOpenMenu(null);
  }, [clearOpenTimer, clearCloseTimer]);

  // Hover is an enhancement on top of click (WCAG 1.4.13): only on hover-capable
  // devices, with a short intent delay so sweeping across the nav doesn't flicker.
  function hoverOpen(id: MenuId) {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    clearOpenTimer();
    clearCloseTimer();
    openTimer.current = window.setTimeout(() => {
      setPinned(false);
      setOpenMenu(id);
    }, 150);
  }

  // Leave/enter are tracked on the <header> itself (see below), so moving from a
  // trigger down into the panel never crosses a "leave" boundary. The 200ms
  // grace forgives diagonal exits; re-entering the header cancels the close.
  function hoverLeave() {
    clearOpenTimer();
    if (pinned) return;
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 200);
  }

  function toggleMenu(id: MenuId) {
    clearOpenTimer();
    clearCloseTimer();
    if (openMenu === id && pinned) {
      setPinned(false);
      setOpenMenu(null);
    } else {
      // Clicking a hover-previewed menu pins it open instead of closing it.
      setPinned(true);
      setOpenMenu(id);
    }
  }

  function onMenuEscape(e: ReactKeyboardEvent) {
    if (e.key !== "Escape" || !openMenu) return;
    e.preventDefault();
    const id = openMenu;
    closeMenu();
    triggerRefs.current[id]?.focus();
  }

  function onMenuBlur(e: ReactFocusEvent) {
    const next = e.relatedTarget as Node | null;
    if (next && e.currentTarget.contains(next)) return;
    closeMenu();
  }

  // Animate the viewport height to the rendered panel's measured height
  // (Ramp/Radix behaviour: 300ms viewport ease, content slides/fades separately).
  useLayoutEffect(() => {
    if (!renderedMenu) return;
    const target = openMenu ? (contentRef.current?.offsetHeight ?? 0) : 0;
    const controls = animate(viewportHeight, target, {
      duration: reduce ? 0 : 0.3,
      ease: VIEWPORT_EASE,
    });
    return () => controls.stop();
  }, [renderedMenu, openMenu, reduce, viewportHeight]);

  useEffect(() => {
    function onResize() {
      if (!renderedMenu || !openMenu || !contentRef.current) return;
      animate(viewportHeight, contentRef.current.offsetHeight, {
        duration: reduce ? 0 : 0.3,
        ease: VIEWPORT_EASE,
      });
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [renderedMenu, openMenu, reduce, viewportHeight]);

  // Unmount the panel after the close animation (240ms fade / 300ms height).
  useEffect(() => {
    if (openMenu || !renderedMenu) return;
    const t = window.setTimeout(() => setRenderedMenu(null), reduce ? 0 : 320);
    return () => window.clearTimeout(t);
  }, [openMenu, renderedMenu, reduce]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        closeMenu();
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => {
    if (!openMenu) return;
    const onDocClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeMenu();
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [openMenu, closeMenu]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const companyActive = ["/about", "/careers", "/partner", "/faq", "/contact"].some(isActive);

  const triggerClass = (active: boolean, expanded: boolean, dimmed: boolean) =>
    `inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 py-2 text-[0.95rem] font-medium transition-[color,background-color,opacity] duration-200 ${
      active || expanded
        ? "text-primary-700"
        : "text-ink-2 hover:bg-primary-50 hover:text-primary-700"
    } ${expanded ? "bg-primary-50" : ""} ${dimmed ? "opacity-60" : ""}`;

  const chevronClass = (expanded: boolean) =>
    `h-4 w-4 transition-transform duration-[250ms] ${expanded ? "rotate-180" : ""}`;

  const closeMobile = () => {
    setOpen(false);
    closeMenu();
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur"
      onMouseEnter={() => {
        clearOpenTimer();
        clearCloseTimer();
      }}
      onMouseLeave={hoverLeave}
    >
      <motion.div
        style={{ scaleX: progressScaleX, height: 2.5 }}
        className="absolute inset-x-0 bottom-0 origin-left bg-primary-600"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-mark.png"
            alt=""
            width={40}
            height={39}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="leading-tight">
            <span className="block text-[1.05rem] font-bold tracking-tight text-primary-950">
              Digi Parikshak
            </span>
            <span className="block text-[0.68rem] font-medium uppercase tracking-[0.14em] text-faint">
              Secure Examinations
            </span>
          </span>
        </Link>

        <div className="hidden lg:block" onBlur={onMenuBlur} onKeyDown={onMenuEscape}>
          <nav aria-label="Primary" className="flex items-center gap-1">
            <ul className="flex items-center gap-1">
              {menuOrder.map((id) => {
                const expanded = openMenu === id;
                const active = id === "company" ? companyActive : isActive(`/${id}`);
                return (
                  <li key={id}>
                    <button
                      ref={(el) => {
                        triggerRefs.current[id] = el;
                      }}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`menu-${id}`}
                      onClick={() => toggleMenu(id)}
                      onMouseEnter={() => hoverOpen(id)}
                      className={triggerClass(active, expanded, openMenu !== null && !expanded)}
                    >
                      {menuConfig[id].label}
                      <ChevronDown className={chevronClass(expanded)} aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>

            {renderedMenu && (
              <motion.div
                id={`menu-${renderedMenu}`}
                className={`absolute inset-x-0 top-full border-b border-line bg-white shadow-lift ${openMenu ? "" : "pointer-events-none"}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: openMenu ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.24, ease: VIEWPORT_EASE }}
                onMouseEnter={() => clearCloseTimer()}
              >
                <motion.div style={{ height: viewportHeight }} className="overflow-hidden">
                  <motion.div
                    key={renderedMenu}
                    ref={contentRef}
                    initial={{ opacity: 0, x: reduce ? "0%" : `${slideDir * 20}%` }}
                    animate={{ opacity: 1, x: "0%" }}
                    transition={{
                      opacity: { duration: reduce ? 0 : 0.25, ease: CONTENT_EASE },
                      x: { duration: reduce ? 0 : 0.5, ease: CONTENT_EASE },
                    }}
                  >
                    <MegaContent menuId={renderedMenu} currentPath={pathname} />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={company.phoneHref1}
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:text-primary-700 xl:flex"
          >
            <Phone className="h-4 w-4 text-primary-600" aria-hidden />
            {company.phones[0]}
          </a>
          <Link
            href="/contact"
            className="hidden rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700 sm:block"
          >
            Request a demo
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => {
              const next = !open;
              setOpen(next);
              if (!next) closeMenu();
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink-2 lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <ul className="mx-auto max-w-7xl space-y-1 px-5 py-4">
            {menuOrder.map((id) => {
              const cfg = menuConfig[id];
              const expanded = openMenu === id;
              const active = id === "company" ? companyActive : isActive(`/${id}`);
              const items = cfg.groups.flatMap((g) => g.items);
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`mobile-sub-${id}`}
                    onClick={() => toggleMenu(id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium ${
                      active ? "bg-primary-50 text-primary-700" : "text-ink-2 hover:bg-surface"
                    }`}
                  >
                    {cfg.label}
                    <ChevronDown className={chevronClass(expanded)} aria-hidden />
                  </button>
                  {expanded && (
                    <ul id={`mobile-sub-${id}`} className="mb-2 ml-3 space-y-1 border-l border-line-soft pl-3">
                      {cfg.mobileAll && (
                        <li>
                          <Link
                            href={cfg.mobileAll.href}
                            onClick={closeMobile}
                            className="block rounded-lg px-3 py-2.5 font-semibold text-primary-700 hover:bg-primary-50"
                          >
                            {cfg.mobileAll.label}
                          </Link>
                        </li>
                      )}
                      {items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeMobile}
                            aria-current={item.href === pathname ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2.5 text-ink-2 hover:bg-surface ${
                              item.href === pathname ? "bg-primary-50 font-medium text-primary-700" : ""
                            }`}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                onClick={closeMobile}
                href="/contact"
                className="block rounded-lg bg-primary-600 px-4 py-3 text-center text-base font-semibold text-white"
              >
                Request a demo
              </Link>
            </li>
            <li>
              <a
                href={company.phoneHref1}
                className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-3 text-base font-medium text-ink-2"
              >
                <Phone className="h-4 w-4 text-primary-600" aria-hidden />
                {company.phones[0]}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
