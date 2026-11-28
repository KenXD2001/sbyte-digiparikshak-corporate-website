"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, Sparkles, X } from "lucide-react";
import { siteConfig, type NavItem } from "@/lib/site";
import { getLenis } from "@/lib/smooth-scroll";
import { getNavIcon } from "@/components/ui/nav-icons";
import { Logo } from "@/components/layout/logo";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  const lastY = useRef(0);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  /** Menu label → its trigger button, for arrow-key navigation. */
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  /** Set when a menu is opened from the keyboard, so focus moves into it.
   *  A ref rather than state: it is read inside an effect and must not itself
   *  trigger a re-render. */
  const focusFirstLinkRef = useRef(false);

  const menuLabels = siteConfig.navItems.map((item) => item.label);

  const focusTrigger = (label: string) => {
    triggerRefs.current[label]?.focus();
    setOpenDropdown(label);
  };

  /** Moves focus between top-level menu buttons (wrapping). */
  const moveTrigger = (label: string, direction: 1 | -1) => {
    const index = menuLabels.indexOf(label);
    const next =
      menuLabels[(index + direction + menuLabels.length) % menuLabels.length];
    focusTrigger(next);
  };

  /* ---------- Scroll behaviour ---------- */
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    if (Math.abs(delta) > 6) {
      const nextHidden = y > 160 && delta > 0 && !mobileOpen;
      setHidden((current) => (current === nextHidden ? current : nextHidden));
      lastY.current = y;
    }
    const nextScrolled = y > 12;
    setScrolled((current) => (current === nextScrolled ? current : nextScrolled));
  });

  /* ---------- Reset menus on navigation ----------
     Adjusted during render (React's recommended pattern for state that
     depends on a changing value) rather than in an effect. */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenDropdown(null);
    setMobileOpen(false);
    setExpandedMobile(null);
  }

  /* ---------- Mega menu: hover intent + keyboard/click support ---------- */
  const clearTimers = () => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const scheduleOpen = (label: string) => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setOpenDropdown(label), 120);
  };

  const scheduleClose = (delay = 320) => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), delay);
  };

  useEffect(() => {
    if (!openDropdown) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        triggerRefs.current[openDropdown]?.focus();
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest?.("[data-nav-dropdown]")) setOpenDropdown(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [openDropdown]);

  /* When a menu is opened from the keyboard, move focus to its first link —
     otherwise the user has to Tab from the top of the page to reach the panel. */
  useEffect(() => {
    if (!openDropdown || !focusFirstLinkRef.current) return;

    focusFirstLinkRef.current = false;
    const panel = document.querySelector("[data-nav-dropdown]");
    panel?.querySelector<HTMLElement>("a[href]")?.focus();
  }, [openDropdown]);

  /* ---------- Mobile drawer: scroll lock, inert page, focus handling ---------- */
  useEffect(() => {
    if (!mobileOpen) return;

    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";

    const main = document.getElementById("main-content");
    const footer = document.getElementById("site-footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const activeMenu = siteConfig.navItems.find(
    (item) => openDropdown === item.label,
  );

  /* ---------- Desktop mega panel ---------- */
  const renderMegaPanel = (item: NavItem) => (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full z-50"
      data-nav-dropdown
      onMouseEnter={() => clearTimers()}
      onMouseLeave={() => scheduleClose(160)}
      onKeyDown={(event) => {
        // Arrow keys walk the panel's links, wrapping at the ends.
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();

        const links = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>("a[href]"),
        );
        if (links.length === 0) return;

        const current = links.indexOf(document.activeElement as HTMLElement);
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const next =
          current === -1
            ? links[0]
            : links[(current + direction + links.length) % links.length];
        next?.focus();
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_1fr_0.82fr] gap-1 overflow-hidden rounded-2xl border border-line/80 bg-white p-2 shadow-2xl shadow-primary-950/10">
          {/* Columns */}
          {item.columns.map((column) => (
            <div key={column.heading} className="p-2">
              <p className="px-2 text-[11px] font-semibold tracking-wider text-faint uppercase">
                {column.heading}
              </p>
              <ul className="mt-2 space-y-0.5">
                {column.links.map((link) => {
                  const Icon = getNavIcon(link.icon);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={pathname === link.href ? "page" : undefined}
                        className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-primary-50"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-strong">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-5 text-muted-text">
                            {link.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Featured block */}
          <div className="relative overflow-hidden rounded-xl border border-primary-100 bg-linear-to-br from-primary-50 via-white to-primary-50 p-5 text-strong">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-10 h-40 w-40 rounded-full bg-primary-200/40 blur-3xl"
            />
            <p className="relative text-[11px] font-semibold tracking-wider text-primary-700 uppercase">
              {item.feature.eyebrow}
            </p>
            <p className="relative mt-2 text-base font-semibold text-balance">
              {item.feature.title}
            </p>
            <p className="relative mt-2 text-xs leading-5 text-body">
              {item.feature.description}
            </p>
            <Link
              href={item.feature.href}
              className="group relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700"
            >
              {item.feature.ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <>
      <header className="sticky top-0 z-50">
        <motion.div
          animate={{ y: hidden ? "-115%" : "0%" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Announcement bar — collapses on scroll */}
          <motion.div
            animate={{ height: scrolled ? 0 : 36 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden overflow-hidden border-b border-primary-100 bg-primary-50 text-strong lg:block"
          >
            <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
              <Link
                href={siteConfig.cta.href}
                className="group flex items-center gap-2 text-primary-800 transition-colors hover:text-primary-600"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary-600" />
                End-to-end examination management — from registration to results
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <div className="flex items-center gap-6">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-1.5 text-primary-800 transition-colors hover:text-primary-600"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {siteConfig.contact.email}
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-1.5 text-primary-800 transition-colors hover:text-primary-600"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Main navigation bar */}
          <div
            className={`relative border-b backdrop-blur-xl transition-colors duration-300 ${
              scrolled
                ? "border-line/80 bg-white/85 shadow-xs shadow-primary-950/5"
                : "border-transparent bg-white/70"
            }`}
          >
            <nav
              aria-label="Main navigation"
              className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
            >
              <Logo priority />

              {/* Desktop navigation */}
              <ul className="hidden items-center gap-0.5 lg:flex">
                {siteConfig.navItems.map((item) => {
                  const open = openDropdown === item.label;
                  const active = isActive(item.href);
                  return (
                    <li
                      key={item.label}
                      className="relative"
                      data-nav-dropdown
                      onMouseEnter={() => scheduleOpen(item.label)}
                      onMouseLeave={() => scheduleClose()}
                    >
                      <button
                        ref={(node) => {
                          triggerRefs.current[item.label] = node;
                        }}
                        type="button"
                        aria-expanded={open}
                        aria-haspopup="true"
                        aria-current={active ? "page" : undefined}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowRight") {
                            event.preventDefault();
                            moveTrigger(item.label, 1);
                            return;
                          }
                          if (event.key === "ArrowLeft") {
                            event.preventDefault();
                            moveTrigger(item.label, -1);
                            return;
                          }
                          if (event.key === "ArrowDown") {
                            event.preventDefault();
                            focusFirstLinkRef.current = true;
                            setOpenDropdown(item.label);
                            return;
                          }
                          if (event.key === "Home") {
                            event.preventDefault();
                            focusTrigger(menuLabels[0]);
                            return;
                          }
                          if (event.key === "End") {
                            event.preventDefault();
                            focusTrigger(menuLabels[menuLabels.length - 1]);
                          }
                        }}
                        onClick={() =>
                          setOpenDropdown((current) =>
                            current === item.label ? null : item.label,
                          )
                        }
                        className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-primary-50 text-primary-700"
                            : "text-body hover:bg-muted hover:text-strong"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Link
                  href={siteConfig.cta.href}
                  className="group relative hidden overflow-hidden rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/25 transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none lg:inline-flex"
                >
                  <span className="relative z-10">{siteConfig.cta.label}</span>
                  <ArrowRight className="relative z-10 ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </Link>

                <button
                  ref={toggleRef}
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-navigation"
                  aria-label="Open navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-body transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none lg:hidden"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </nav>

            {/* Mega menu panel — anchored to the full header width */}
            <AnimatePresence>
              {activeMenu && renderMegaPanel(activeMenu)}
            </AnimatePresence>
          </div>
        </motion.div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-primary-950/25 backdrop-blur-sm"
            />

            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
                <Logo onClick={() => setMobileOpen(false)} />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-body transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:outline-none"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-5 py-6"
              >
                <ul className="space-y-1">
                  {siteConfig.navItems.map((item, index) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + index * 0.05,
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="border-b border-line pb-1"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex-1 rounded-lg px-2 py-3 text-base font-semibold text-strong"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={expandedMobile === item.label}
                          aria-label={`Show ${item.label} sections`}
                          onClick={() =>
                            setExpandedMobile((current) =>
                              current === item.label ? null : item.label,
                            )
                          }
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted-text transition-colors hover:bg-muted"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              expandedMobile === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {expandedMobile === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-4 pb-3 pl-2">
                              {item.columns.map((column) => (
                                <div key={column.heading}>
                                  <p className="text-[11px] font-semibold tracking-wider text-faint uppercase">
                                    {column.heading}
                                  </p>
                                  <ul className="mt-2 space-y-0.5">
                                    {column.links.map((link) => {
                                      const Icon = getNavIcon(link.icon);
                                      return (
                                        <li key={link.href}>
                                          <Link
                                            href={link.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-body transition-colors hover:bg-primary-50 hover:text-primary-700"
                                          >
                                            <Icon className="h-4 w-4 shrink-0 text-primary-600" />
                                            {link.label}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32, duration: 0.35 }}
                  className="mt-6 space-y-4"
                >
                  <Link
                    href={siteConfig.cta.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/25 transition-colors hover:bg-primary-700"
                  >
                    {siteConfig.cta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <div className="space-y-2 text-sm text-body">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="flex items-center gap-2 py-1"
                    >
                      <Mail className="h-4 w-4 text-primary-600" />
                      {siteConfig.contact.email}
                    </a>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 py-1"
                    >
                      <Phone className="h-4 w-4 text-primary-600" />
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </motion.div>
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </>
  );
}
