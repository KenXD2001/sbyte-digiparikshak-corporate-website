import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuHub } from "@/components/layout/menu-hub";
import { menuFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sectors We Serve",
  description:
    "Purpose-built examination programmes for education, hiring, workforce development and licensing bodies.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  const item = menuFor("/sectors");
  if (!item) notFound();

  return <MenuHub item={item} />;
}
