import type { Metadata } from "next";
import { LegalDocPage } from "@/components/layout/legal-doc";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { LEGAL_DOCS } from "@/lib/legal";

const doc = LEGAL_DOCS.accessibility;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/legal/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <BreadcrumbJsonLd href="/legal/accessibility" />
      <LegalDocPage doc={doc} />
    </>
  );
}
