import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/post-examination");

export default function SolutionsPostExaminationPage() {
  return <PlaceholderPage href="/solutions/post-examination" />;
}
