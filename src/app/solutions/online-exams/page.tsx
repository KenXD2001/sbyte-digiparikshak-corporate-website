import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/solutions/online-exams");

export default function SolutionsOnlineExamsPage() {
  return <PlaceholderPage href="/solutions/online-exams" />;
}
