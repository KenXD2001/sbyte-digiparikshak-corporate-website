import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { StatsBand } from "@/components/sections/stats-band";
import { ServicesPreview } from "@/components/sections/services-preview";
import { ProductBento } from "@/components/sections/product-bento";
import { Process } from "@/components/sections/process";
import { WhyUs } from "@/components/sections/why-us";
import { SectorRouting } from "@/components/sections/sector-routing";
import { Testimonials } from "@/components/sections/testimonials";
import { SecurityStrip } from "@/components/sections/security-strip";
import { Faq } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <StatsBand />
      <ServicesPreview />
      <ProductBento />
      <Process />
      <WhyUs />
      <SectorRouting />
      <Testimonials />
      <SecurityStrip />
      <Faq />
      <CtaBand />
    </>
  );
}
