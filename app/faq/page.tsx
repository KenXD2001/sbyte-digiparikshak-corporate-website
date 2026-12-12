import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "FAQs — Delivery Modes, OSM, OMR, Proctoring, Biometrics & Pricing",
  description:
    "Answers on Digi Parikshak examination modes, digital evaluation (OSM/OMR), AI proctoring, biometric verification, AI question papers, integrations, manpower and engagement pricing.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Help centre · FAQs"
        title="Clear answers for confident examinations"
        text="How Digi Parikshak supports the complete examination lifecycle — from exam delivery and candidate security to digital evaluation, result processing and on-ground operations. These answers are an overview; exact configurations are confirmed with our team."
      />
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <Reveal>
            <FaqList />
            <p className="mt-8 text-sm leading-relaxed text-faint">
              Service scope, availability and operational arrangements are confirmed case by case.
            </p>
          </Reveal>
        </div>
      </section>
      <CtaBand
        title="Still have a question about your examination?"
        text="Tell us what you need to deliver, secure or evaluate. We'll help you explore a suitable combination of Digi Parikshak services."
      />
    </>
  );
}
