import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/hybrid-exams");

export default function SolutionsHybridExamsPage() {
  return <PlaceholderPage href="/solutions/hybrid-exams" />;
}
