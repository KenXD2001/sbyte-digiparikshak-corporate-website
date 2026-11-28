import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/products/digi-verse");

export default function ProductsDigiVersePage() {
  return <PlaceholderPage href="/products/digi-verse" />;
}
