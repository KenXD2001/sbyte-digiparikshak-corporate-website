import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuHub } from "@/components/layout/menu-hub";
import { menuFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Get to know Digi Parikshak — our story, our leadership and the resources we share.",
  alternates: { canonical: "/company" },
};

export default function CompanyPage() {
  const item = menuFor("/company");
  if (!item) notFound();

  return <MenuHub item={item} />;
}
