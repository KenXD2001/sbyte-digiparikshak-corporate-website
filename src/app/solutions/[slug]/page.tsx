import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailLayout } from "@/components/ui";
import { solutions } from "@/lib/site";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = solutions.find((s) => s.slug === slug);
  return item
    ? { title: item.title, description: item.metaDescription }
    : { title: "Solution not found" };
}

export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = solutions.find((s) => s.slug === slug);
  if (!item) notFound();
  return <DetailLayout item={item} />;
}
