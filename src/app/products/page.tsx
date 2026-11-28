import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MenuHub } from "@/components/layout/menu-hub";
import { menuFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The Digi suite — purpose-built modules that cover every layer of secure digital assessment.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const item = menuFor("/products");
  if (!item) notFound();

  return <MenuHub item={item} />;
}
