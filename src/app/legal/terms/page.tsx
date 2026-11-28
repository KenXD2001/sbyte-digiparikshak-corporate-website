import type { Metadata } from "next";
import { LegalDocPage } from "@/components/layout/legal-doc";
import { BreadcrumbJsonLd } from "@/components/layout/json-ld";
import { LEGAL_DOCS } from "@/lib/legal";

const doc = LEGAL_DOCS.terms;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd href="/legal/terms" />
      <LegalDocPage doc={doc} />
    </>
  );
}
