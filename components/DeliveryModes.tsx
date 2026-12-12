"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Globe, Layers, MonitorSmartphone, Network } from "lucide-react";
import Link from "next/link";

const modes = [
  {
    id: "ibt",
    label: "Web-Based (IBT)",
    icon: Globe,
    title: "Internet-based examination",
    text: "Candidates attempt over the internet with secure-browser lockdown. AI-based remote proctoring and candidate authentication can be layered in where the assessment requires them, with sessions monitored in real time.",
    points: ["Secure browser lockdown", "AI proctoring & candidate authentication", "Real-time monitoring, alerts, logs & recordings"],
    href: "/products/online-examinations",
  },
  {
    id: "pxe",
    label: "Offline LAN / PXE",
    icon: Network,
    title: "Local-server computer-based testing",
    text: "Exam delivery over the centre's intranet with central server control. External access is prevented with whitelisted devices and secure-browser restrictions, and centres are supervised on-ground.",
    points: ["No active internet needed during the test", "Encrypted papers with time-bound unlock keys", "CCTV, system logs & technical supervision"],
    href: "/products/lan-pxe-cbt",
  },
  {
    id: "lab",
    label: "Campus Lab (CBT)",
    icon: MonitorSmartphone,
    title: "Computer-based exams in your labs",
    text: "Run standardised computer-based examinations on controlled lab infrastructure — your own computer labs or partner centres — without personal laptops or public internet, secured by access control and invigilation.",
    points: ["Works with existing lab infrastructure", "Standardised conditions without public internet", "Access control & invigilation"],
    href: "/products/lan-pxe-cbt",
  },
  {
    id: "hybrid-paper",
    label: "Hybrid & Paper",
    icon: Layers,
    title: "Mixed delivery, paper when needed",
    text: "Assign online or local-server delivery per centre or batch within one programme. Paper-based examinations remain supported with secure logistics, high-speed OMR digitisation and digital evaluation.",
    points: ["Mode chosen per centre or batch", "Paper exams with custody controls & OMR", "Faster evaluation, results & audit trails"],
    href: "/products/hybrid-test",
  },
] as const;

export default function DeliveryModes() {
  const [active, setActive] = useState<(typeof modes)[number]["id"]>("ibt");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const mode = modes.find((m) => m.id === active) ?? modes[0];

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = modes.length - 1;
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(modes[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Examination delivery modes" className="flex flex-wrap gap-2">
        {modes.map((m, i) => {
          const Icon = m.icon;
          const selected = m.id === active;
          return (
            <button
              key={m.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              aria-selected={selected}
              aria-controls={`mode-panel-${m.id}`}
              id={`mode-tab-${m.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(m.id)}
              onKeyDown={(e) => onTabKeyDown(e, i)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                selected
                  ? "border-primary-600 bg-primary-600 text-white shadow-sm"
                  : "border-line bg-white text-ink-2 hover:border-primary-300 hover:text-primary-700"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {m.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode.id}
          role="tabpanel"
          id={`mode-panel-${mode.id}`}
          aria-labelledby={`mode-tab-${mode.id}`}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_1fr]"
        >
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold tracking-[-0.01em] text-primary-950">{mode.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">{mode.text}</p>
            <Link
              href={mode.href}
              className="group mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 font-semibold text-primary-700 hover:text-primary-800 hover:underline lg:pt-5"
            >
              Explore this delivery mode
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
          <ul className="space-y-3">
            {mode.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-ink-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                  <Check className="h-3 w-3" aria-hidden />
                </span>
                <span className="text-[0.95rem] font-medium">{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
