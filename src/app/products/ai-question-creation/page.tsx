import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/products/ai-question-creation");

export default function ProductsAiQuestionCreationPage() {
  return <PlaceholderPage href="/products/ai-question-creation" />;
}
