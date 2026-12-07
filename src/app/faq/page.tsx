import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, FaqList, PageHero } from "@/components/ui";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Digi Parikshak examination management — delivery modes, identity verification, sectors served, and how to start a programme.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        crumb="FAQs"
        title="Frequently asked questions."
        lede="Straight answers about what we do, how examinations run, and how to start. Anything else — email info@digiparikshak.com or call +91 7488051388."
      />
      <section>
        <Container className="py-16 lg:py-20">
          <Reveal>
            <FaqList items={faqs} />
          </Reveal>
        </Container>
      </section>
      <CtaBand title="Still deciding?" text="A short call will map your candidate volume and timeline to the right delivery model — no obligation." />
    </>
  );
}
