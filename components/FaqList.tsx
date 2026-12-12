"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Search } from "lucide-react";
import { faqs } from "@/lib/content";

const categories = ["All questions", ...Array.from(new Set(faqs.map((f) => f.category)))];

export default function FaqList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All questions");
  const [open, setOpen] = useState<string | null>(faqs[0]?.q ?? null);
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((f) => {
      const inCategory = category === "All questions" || f.category === category;
      const inQuery = !q || `${f.q} ${f.a}`.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [query, category]);

  return (
    <div>
      <h2 className="sr-only">Frequently asked questions</h2>
      <div className="flex flex-col gap-4">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search frequently asked questions</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search — e.g. OSM, proctoring, offline exams…"
            className="min-h-12 w-full rounded-xl border border-line bg-white py-3 pl-11 pr-4 text-base text-ink placeholder:text-faint focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                category === c
                  ? "border-primary-600 bg-primary-600 text-white"
                  : "border-line bg-white text-ink-2 hover:border-primary-300 hover:text-primary-700"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-xl border border-line bg-surface px-5 py-6 text-muted" role="status">
          No matching questions found. Try another keyword, choose “All questions”, or contact our team for help.
        </p>
      ) : (
        <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
          {filtered.map((f) => {
            const isOpen = open === f.q;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${f.q.replace(/[^a-z0-9]+/gi, "-")}`}
                    onClick={() => setOpen(isOpen ? null : f.q)}
                    className="flex min-h-14 w-full items-start justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span>
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary-700">
                        {f.category}
                      </span>
                      <span className={`mt-1 block text-base font-semibold ${isOpen ? "text-primary-800" : "text-ink"}`}>
                        {f.q}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-primary-600 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${f.q.replace(/[^a-z0-9]+/gi, "-")}`}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
