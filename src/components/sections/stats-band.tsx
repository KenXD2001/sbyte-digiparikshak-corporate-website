import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Outcome-proof band. Figures are illustrative sample data until real
 * platform metrics are wired in (see README "Placeholders to replace").
 */
const STATS = [
  { value: 12, suffix: "M+", label: "Candidates assessed" },
  { value: 850, suffix: "+", label: "Examinations conducted" },
  { value: 99.99, suffix: "%", label: "Platform uptime", decimals: 2 },
  { value: 320, suffix: "+", label: "Exam centres managed" },
];

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-primary-950 py-16 sm:py-20">
      {/* The single dark band on the otherwise light site — brand navy, used
          only here as a high-contrast proof moment. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(160,193,254,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(160,193,254,0.12)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary-600/30 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tone="onDark"
            eyebrow="Proven at scale"
            title="Numbers behind high-stakes examinations"
          />
        </Reveal>

        <Stagger
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4"
          gap={0.08}
        >
          {STATS.map((stat) => (
            <StaggerItem key={stat.label} className="h-full">
              <div className="flex h-full flex-col justify-center bg-primary-950 px-6 py-8">
                <p className="text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl">
                  <CountUp
                    to={stat.value}
                    suffix={stat.suffix}
                    decimals={"decimals" in stat ? stat.decimals : 0}
                  />
                </p>
                <p className="mt-2 text-sm font-medium text-primary-200/80">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
