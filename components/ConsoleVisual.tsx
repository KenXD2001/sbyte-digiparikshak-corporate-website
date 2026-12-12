import {
  ArrowRight,
  Bot,
  Check,
  Fingerprint,
  Lock,
  MonitorSmartphone,
  ScanLine,
  Server,
  ShieldCheck,
  Sparkles,
  Timer,
  User,
} from "lucide-react";
import type { Product } from "@/lib/content";
import Parallax from "./Parallax";

const titles: Record<Product["visual"], string> = {
  exam: "Examination workspace",
  proctor: "Remote proctoring",
  omr: "OMR evaluation console",
  osm: "On-screen marking",
  aiqp: "Question paper workspace",
  biometric: "Candidate verification",
  hybrid: "Hybrid delivery control",
  pxe: "Local-server delivery",
};

function Chip({ label, tone = "blue" }: { label: string; tone?: "blue" | "green" | "amber" }) {
  const tones = {
    blue: "bg-primary-50 text-primary-700 ring-primary-100",
    green: "bg-green-50 text-green-700 ring-green-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ring-1 ${tones[tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}

function Row({ label, value, done }: { label: string; value: string; done?: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-line-soft py-2 text-sm last:border-0">
      <span className="flex items-center gap-2 text-ink-2">
        {done ? (
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
            <Check className="h-3 w-3" aria-hidden />
          </span>
        ) : (
          <span className="h-5 w-5 shrink-0 rounded-full border border-line bg-surface" aria-hidden />
        )}
        {label}
      </span>
      <span className="font-medium tabular-nums text-ink-2">{value}</span>
    </li>
  );
}

export default function ConsoleVisual({ visual }: { visual: Product["visual"] }) {
  return (
    <Parallax amount={18}>
    <div className="overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-line" aria-hidden="true">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white">
            <ShieldCheck className="h-4.5 w-4.5" aria-hidden />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold text-primary-950">Digi Parikshak</span>
            <span className="block truncate text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-faint">
              {titles[visual]}
            </span>
          </span>
        </span>
        <span className="hidden shrink-0 sm:inline-flex"><Chip label="Secure session" /></span>
      </div>

      <div className="p-4 sm:p-5">
        {visual === "exam" && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink">Question 14 of 40</p>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-ink-2">
                <Timer className="h-4 w-4 text-primary-600" /> 42:18
                <span className="text-xs font-medium text-faint">left</span>
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Which of the following best describes the primary purpose of a controlled
              examination environment?
            </p>
            <ul className="mt-3.5 space-y-1.5 text-sm">
              {["Faster result declaration", "Consistent, verifiable conditions for every candidate", "Reduced paper handling", "Lower invigilation needs"].map((o, i) => (
                <li key={o} className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 ${i === 1 ? "border-primary-500 bg-primary-50 font-medium text-primary-800 ring-1 ring-primary-200" : "border-line text-ink-2"}`}>
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.65rem] font-bold ${i === 1 ? "border-primary-600 bg-primary-600 text-white" : "border-line text-faint"}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {o}
                  {i === 1 && <Check className="ml-auto h-4 w-4 shrink-0 text-primary-600" aria-hidden />}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 rounded-full bg-line">
                <div className="h-1.5 w-[35%] rounded-full bg-primary-600" />
              </div>
              <p className="shrink-0 text-xs font-medium tabular-nums text-faint">14 of 40 answered</p>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-semibold text-white">
                Next <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        )}
        {visual === "proctor" && (
          <div>
            <div className="relative flex aspect-[16/5] items-center justify-center rounded-xl bg-primary-50">
              <span className="flex flex-col items-center gap-1.5">
                <Bot className="h-8 w-8 text-primary-300" aria-hidden />
                <span className="text-[0.7rem] font-medium text-primary-400">Candidate feed</span>
              </span>
              <span className="absolute left-3 top-3"><Chip label="Recording" tone="amber" /></span>
              <span className="absolute bottom-3 left-3"><Chip label="Face verified" tone="green" /></span>
            </div>
            <ul className="mt-3">
              <Row label="Audio check" value="Passed" done />
              <Row label="Tab-switch events" value="0" done />
              <Row label="Extra person detected" value="Flagged" />
            </ul>
            <p className="mt-2.5 text-xs text-faint">AI flag awaits human review — not proof of misconduct.</p>
          </div>
        )}

        {visual === "omr" && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <ScanLine className="h-4 w-4 text-primary-600" aria-hidden /> Answer-sheet processing
              </p>
              <Chip label="Key applied" tone="green" />
            </div>
            <ul className="mt-3 space-y-1.5 text-sm">
              {[["Sheet A-1042", "Scored", "green"], ["Sheet A-1043", "Double mark — review", "amber"], ["Sheet A-1044", "Scored", "green"], ["Sheet A-1045", "Blank response flagged", "amber"]].map(([s, v, t]) => (
                <li key={s} className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2">
                  <span className="font-medium text-ink-2">{s}</span>
                  <Chip label={v} tone={t as "green" | "amber"} />
                </li>
              ))}
            </ul>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
              <p className="font-medium text-faint">Flatbed / ADF · JPG · PNG · PDF</p>
              <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary-700">
                View results <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </div>
          </div>
        )}

        {visual === "osm" && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink">Answer script</p>
              <Chip label="Identity masked" tone="green" />
            </div>
            <div className="mt-3 rounded-xl border border-line p-4">
              <div className="space-y-2.5">
                <div className="h-2.5 w-11/12 rounded bg-line" />
                <div className="h-2.5 w-full rounded bg-primary-100 ring-1 ring-primary-200" />
                <div className="h-2.5 w-4/5 rounded bg-line" />
                <div className="h-2.5 w-3/5 rounded bg-line" />
              </div>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700">
                <Check className="h-3.5 w-3.5" aria-hidden /> Annotation added · Q3
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 rounded-full bg-line">
                <div className="h-1.5 w-[76%] rounded-full bg-primary-600" />
              </div>
              <p className="shrink-0 text-xs font-medium tabular-nums text-faint">38 of 50 scripts evaluated</p>
            </div>
          </div>
        )}

        {visual === "aiqp" && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Sparkles className="h-4 w-4 text-primary-600" aria-hidden /> Draft ready for review
              </p>
              <Chip label="Set A" />
            </div>
            <ul className="mt-3 space-y-1.5 text-sm">
              {["Q1 · MCQ · Remember", "Q2 · Case study · Apply", "Q3 · Short answer · Analyse"].map((q) => (
                <li key={q} className="rounded-lg border border-line px-3 py-2 font-medium text-ink-2">{q}</li>
              ))}
            </ul>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
              <p className="font-medium text-faint">English · Hindi · Sets A / B / C</p>
              <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary-700">
                Approve &amp; export <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </div>
          </div>
        )}

        {visual === "biometric" && (
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 ring-1 ring-primary-100">
                <Fingerprint className="h-6 w-6 text-primary-600" aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-sm font-semibold text-ink">Identity verified</span>
                <span className="block text-xs text-faint">Fingerprint · iris · live photo</span>
              </span>
              <span className="ml-auto shrink-0"><Chip label="Face captured" tone="green" /></span>
            </div>
            <ul className="mt-3">
              <Row label="ID & admit card verified" value="Done" done />
              <Row label="Offline-first capture" value="Active" done />
              <Row label="Encrypted sync" value="Scheduled" />
            </ul>
          </div>
        )}

        {visual === "hybrid" && (
          <div>
            <ul className="space-y-1.5 text-sm">
              <li className="flex items-center gap-3 rounded-lg border border-primary-300 bg-primary-50/60 px-3 py-2.5">
                <MonitorSmartphone className="h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                <span className="leading-tight">
                  <span className="block font-semibold text-ink">Online IBT</span>
                  <span className="block text-xs text-muted">Over the internet — remote &amp; connected centres</span>
                </span>
                <span className="ml-auto shrink-0"><Chip label="Live" tone="green" /></span>
              </li>
              <li className="flex items-center gap-3 rounded-lg border border-line px-3 py-2.5">
                <Server className="h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                <span className="leading-tight">
                  <span className="block font-semibold text-ink">Local-server CBT</span>
                  <span className="block text-xs text-muted">Centre LAN — no internet during the test</span>
                </span>
                <span className="ml-auto shrink-0"><Chip label="Syncs back" /></span>
              </li>
            </ul>
            <p className="mt-3.5 flex items-center gap-2 border-t border-line-soft pt-3 text-xs font-medium text-ink-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary-600" aria-hidden />
              One platform — unified responses, scorecards &amp; reporting
            </p>
          </div>
        )}

        {visual === "pxe" && (
          <div>
            <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
              <div className="rounded-lg bg-surface px-3 py-2 ring-1 ring-line-soft">
                <Server className="mx-auto h-5 w-5 text-primary-600" aria-hidden />
                <p className="mt-1 text-[0.7rem] font-semibold text-ink">Centre server</p>
              </div>
              <span className="h-px w-full max-w-10 bg-primary-300" aria-hidden />
              <div className="rounded-lg bg-surface px-3 py-2 ring-1 ring-line-soft">
                <MonitorSmartphone className="mx-auto h-5 w-5 text-primary-600" aria-hidden />
                <p className="mt-1 text-[0.7rem] font-semibold text-ink">Local network</p>
              </div>
              <span className="h-px w-full max-w-10 bg-primary-300" aria-hidden />
              <div className="rounded-lg bg-surface px-3 py-2 ring-1 ring-line-soft">
                <User className="mx-auto h-5 w-5 text-primary-600" aria-hidden />
                <p className="mt-1 text-[0.7rem] font-semibold text-ink">Candidate PCs</p>
              </div>
            </div>
            <ul className="mt-3.5">
              <Row label="Data synchronised & verified" value="Ready" done />
              <Row label="Runs without active internet" value="During test" done />
            </ul>
            <p className="mt-2.5 text-xs text-faint">Encrypted papers · time-bound unlock · responses sync back on connectivity</p>
          </div>
        )}
      </div>

      <p className="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft bg-surface px-5 py-2.5 text-[0.7rem] font-medium text-faint">
        <span>Illustrative workspace — built from documented capabilities</span>
        <span className="hidden items-center gap-1 sm:inline-flex"><Lock className="h-3 w-3" /> Encrypted session</span>
      </p>
    </div>
    </Parallax>
  );
}
