import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/pre-examination");

export default function SolutionsPreExaminationPage() {
  return <PlaceholderPage href="/solutions/pre-examination" />;
}
