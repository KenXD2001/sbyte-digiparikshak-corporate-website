"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Magnetic } from "@/components/ui/magnetic";
import { Parallax } from "@/components/ui/parallax";
import { TextReveal } from "@/components/ui/text-reveal";
import { CountUp } from "@/components/ui/count-up";
import {
  ArrowRight,
  Check,
  Clock,
  Globe,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

const stages = [
  "Registration & eligibility",
  "Identity verification",
  "Exam scheduling",
  "Result processing",
];

const consoleStats = [
  { label: "Registered", value: 12480 },
  { label: "In progress", value: 3920 },
  { label: "Flagged", value: 14 },
];

// Mini bar chart for the console card (illustrative hourly registrations).
const BARS = [34, 52, 41, 66, 58, 78, 70, 92, 84, 100, 88, 95];

const trustPoints = [
  { icon: ShieldCheck, label: "Security-first delivery" },
  { icon: Globe, label: "Region-ready infrastructure" },
  { icon: Clock, label: "Registration to results" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll-linked: content drifts up slightly as the hero leaves the viewport.
  // Deliberately NO opacity fade here — tying the whole hero's opacity to
  // useScroll meant a mis-measured progress value (Lenis/layout shift) could
  // leave the first screen completely blank. Drift only, always visible.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-linear-to-b from-primary-50/80 via-white to-white"
    >
      {/* Grid + ambient background layers (parallax).
          `isolate` gives this section its own stacking context so the layers
          paint above the section's gradient — with a plain `relative` (no
          stacking context) a negative z-index child would slide *behind* the
          background and disappear. */}
      <Parallax distance={18} className="pointer-events-none absolute inset-0">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(29,91,245,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,91,245,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
        />
      </Parallax>

      <Parallax distance={26} className="pointer-events-none absolute inset-0">
        <div
          aria-hidden
          className="absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-primary-200/50 blur-[110px]"
        />
        <div
          aria-hidden
          className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-primary-100/70 blur-[120px]"
        />
      </Parallax>

      <motion.div
        style={reduceMotion ? undefined : { y: contentY }}
        className="relative mx-auto grid max-w-7xl gap-14 px-4 pt-16 pb-24 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8 lg:pt-24 lg:pb-32"
      >
        {/* Copy */}
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary-700 uppercase backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Examination Management Solutions
            </span>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            <TextReveal text="Conduct Secure Examinations" delay={0.05} />
            <span className="bg-linear-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              <TextReveal text="& Assessments at Scale" delay={0.2} />
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-6 max-w-xl text-lg leading-8 text-pretty text-body"
          >
            Complete examination lifecycle — from delivery and AI proctoring
            to evaluation, operations, and result processing.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Magnetic strength={0.18}>
              <Link
                href="/solutions"
                className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary-600 px-8 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
              >
                <span className="relative z-10">Explore Solutions</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </Link>
            </Magnetic>

            <Link
              href="/company/contact"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-white/80 px-8 text-sm font-semibold text-body backdrop-blur transition-colors hover:border-primary-300 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
            >
              Talk to Our Team
            </Link>
          </motion.div>

          <motion.ul
            variants={staggerItem}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-body">
                <Icon className="h-4 w-4 text-primary-600" />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Product visual */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative rounded-[1.75rem] border border-line/80 bg-white/90 p-6 shadow-2xl shadow-primary-950/10 backdrop-blur">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-text uppercase">
                  Examination console
                </p>
                <p className="mt-1 text-sm font-semibold text-strong">
                  Regional Recruitment Drive
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success-50 px-2.5 py-1 text-xs font-semibold text-success-700">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success-500" />
                </span>
                Live
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-medium text-muted-text">
                <span>Sync progress</span>
                <span className="text-primary-700">78%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "78%" }}
                  transition={{ duration: 1.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-linear-to-r from-primary-500 to-primary-700"
                />
              </div>
            </div>

            {/* Mini activity chart */}
            <div className="mt-6 rounded-xl border border-line bg-subtle/60 p-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-wide text-muted-text uppercase">
                  Registrations / hour
                </span>
                <span className="text-[11px] font-semibold text-success-600">+18.2%</span>
              </div>
              <div className="mt-2 flex h-14 items-end gap-1">
                {BARS.map((h, i) => (
                  <motion.span
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      delay: 0.4 + i * 0.04,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ height: `${h}%` }}
                    className={`w-full origin-bottom rounded-sm ${
                      i === BARS.length - 1
                        ? "bg-primary-600"
                        : "bg-primary-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {consoleStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + index * 0.08, duration: 0.5 }}
                  className="rounded-xl border border-line bg-subtle/80 px-3 py-3"
                >
                  <p className="text-lg font-bold tabular-nums text-strong">
                    <CountUp to={stat.value} duration={1.6} />
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-muted-text">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 space-y-2">
              {stages.map((stage, index) => (
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + index * 0.08, duration: 0.45 }}
                  className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-medium text-body">{stage}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating accent cards */}
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-4 hidden sm:block"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-lg shadow-primary-950/10">
              <ShieldCheck className="h-4 w-4 text-primary-600" />
              <span className="text-xs font-semibold text-strong">Audit-ready</span>
            </div>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -right-3 -bottom-6 hidden sm:block"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-lg shadow-primary-950/10">
              <Users className="h-4 w-4 text-primary-600" />
              <span className="text-xs font-semibold text-strong">
                12,480 candidates
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
