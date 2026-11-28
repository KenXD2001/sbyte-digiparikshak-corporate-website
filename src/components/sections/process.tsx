"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { Stagger, StaggerItem } from "@/components/ui/stagger";

const steps = [
  {
    title: "Registration & eligibility",
    description:
      "Candidates register and verify their details against your criteria, with automated eligibility checks and confirmations.",
  },
  {
    title: "Scheduling & logistics",
    description:
      "Slots, centres and rosters are planned around real regional connectivity — including low-bandwidth and remote locations.",
  },
  {
    title: "Conducting the examination",
    description:
      "Secure, proctored online delivery with monitoring, randomisation and strict access controls throughout the window.",
  },
  {
    title: "Evaluation & results",
    description:
      "Responses are evaluated, normalised and published, with clear reporting your stakeholders can act on immediately.",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  return (
    <section id="process" className="relative overflow-hidden bg-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              A managed pipeline from registration to results
            </h2>
            <p className="mt-4 text-lg leading-8 text-pretty text-body">
              Four coordinated stages, one accountable partner — so nothing
              falls between the gaps.
            </p>
          </div>
        </Reveal>

        <div ref={ref} className="relative mt-14">
          {/* Scroll-linked timeline */}
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-[19px] w-px bg-muted sm:left-[23px]"
          >
            <motion.div
              style={reduceMotion ? { scaleY: 1 } : { scaleY }}
              className="h-full w-full origin-top bg-linear-to-b from-primary-500 to-primary-700"
            />
          </div>

          <Stagger className="space-y-10" gap={0.12}>
            {steps.map((step, index) => (
              <StaggerItem key={step.title}>
                <div className="relative flex gap-6 sm:gap-8">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-200 bg-white text-sm font-bold text-primary-700 shadow-sm sm:h-12 sm:w-12 sm:text-base">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pb-2">
                    <h3 className="text-lg font-semibold text-strong sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-body sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
