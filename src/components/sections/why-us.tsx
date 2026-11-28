import { Check, Globe, Lock, Server, Sparkles } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/ui/stagger";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";
import { SectionHeading } from "@/components/ui/section-heading";

const differentiators = [
  {
    icon: Globe,
    title: "Region-wise infrastructure mastery",
    description:
      "We understand the reality of connectivity and infrastructure differences across regions — and design around them.",
  },
  {
    icon: Lock,
    title: "Strict security adherence",
    description:
      "A proven track record of meeting the security standards demanded by high-stakes, large-scale examinations.",
  },
  {
    icon: Server,
    title: "End-to-end ownership",
    description:
      "One team accountable for every stage — registration, delivery, evaluation and result processing.",
  },
  {
    icon: Sparkles,
    title: "Precision & reliability",
    description:
      "Smooth online evaluations and administration, delivered with the accuracy that public and private exams demand.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8">
        {/* Copy */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Why Digi Parikshak"
              title="Built for examinations that cannot afford to go wrong"
              description="High-stakes testing demands more than a platform. It demands a partner who has already solved the difficult parts — connectivity, scale, security and regional nuance."
            />
          </Reveal>

          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2" gap={0.1}>
            {differentiators.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
                    <item.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-strong">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-body">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Visual */}
        <Reveal delay={0.1} className="relative">
          <div className="relative mx-auto h-[26rem] max-w-lg">
            <Parallax distance={10} className="absolute inset-0">
              <div className="absolute inset-x-6 inset-y-0 rounded-[1.75rem] border border-line bg-linear-to-br from-primary-50 via-white to-subtle shadow-xl shadow-primary-950/5" />
            </Parallax>

            <Parallax distance={16} direction="down" className="absolute inset-0">
              <div className="absolute inset-x-0 top-10 rounded-2xl border border-line bg-white p-5 shadow-lg shadow-primary-950/5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-wide text-muted-text uppercase">
                    Deployment readiness
                  </p>
                  <span className="rounded-full bg-success-50 px-2.5 py-1 text-xs font-semibold text-success-700">
                    Verified
                  </span>
                </div>
                <div className="mt-4 space-y-2.5">
                  {[
                    "Identity & access controls",
                    "Network resilience testing",
                    "Audit trail & reporting",
                  ].map((line) => (
                    <div key={line} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                        <Check aria-hidden className="h-3 w-3" />
                      </span>
                      <span className="text-sm text-body">{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Parallax>

            <Parallax distance={22} className="absolute inset-0">
              <div className="absolute inset-x-10 bottom-8 rounded-2xl border border-primary-200 bg-primary-50/80 p-5 backdrop-blur">
                <p className="text-xs font-semibold tracking-wide text-primary-700 uppercase">
                  Regional coverage
                </p>
                <p className="mt-2 text-sm leading-6 text-body">
                  Solutions tuned to the connectivity realities of each region —
                  from metro candidates to remote centres.
                </p>
              </div>
            </Parallax>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
