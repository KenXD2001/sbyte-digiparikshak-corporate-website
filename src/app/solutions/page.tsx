import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuHub } from "@/components/layout/menu-hub";
import { menuFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "End-to-end examination management across every delivery mode and every stage of the examination lifecycle.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const item = menuFor("/solutions");
  if (!item) notFound();

  return <MenuHub item={item} />;
}
