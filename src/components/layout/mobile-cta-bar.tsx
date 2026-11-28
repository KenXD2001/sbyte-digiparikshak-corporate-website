"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { CalendarClock, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

/**
 * Mobile conversion bar.
 *
 * On a phone the header CTA is the first thing to disappear (the nav collapses
 * to a hamburger), so the two actions that matter — book a demo, call us —
 * stay pinned to the bottom of the viewport once the visitor is past the hero.
 *
 * Hidden on desktop, where the header CTA is always visible. The safe-area
 * padding keeps it clear of the iOS home indicator.
 */
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 420;
    setVisible((current) => (current === next ? current : next));
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur-lg lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex items-center gap-2.5 px-4 py-3">
            <Link
              href={siteConfig.cta.href}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary-600 text-sm font-semibold text-white shadow-sm shadow-primary-600/25 transition-colors active:bg-primary-700"
            >
              <CalendarClock aria-hidden className="h-4 w-4" />
              Request a demo
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
              aria-label={`Call ${siteConfig.contact.phone}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-white text-primary-700 transition-colors active:bg-primary-50"
            >
              <Phone aria-hidden className="h-4.5 w-4.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
