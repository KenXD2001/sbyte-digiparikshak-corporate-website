import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailLayout } from "@/components/ui";
import { products } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = products.find((p) => p.slug === slug);
  return item
    ? { title: item.title, description: item.metaDescription }
    : { title: "Product not found" };
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = products.find((p) => p.slug === slug);
  if (!item) notFound();
  return <DetailLayout item={item} />;
}
