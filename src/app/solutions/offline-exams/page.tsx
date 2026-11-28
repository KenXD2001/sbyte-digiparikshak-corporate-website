import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/offline-exams");

export default function SolutionsOfflineExamsPage() {
  return <PlaceholderPage href="/solutions/offline-exams" />;
}
