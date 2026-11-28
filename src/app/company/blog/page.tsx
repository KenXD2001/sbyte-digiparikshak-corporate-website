import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("/company/blog");

export default function CompanyBlogPage() {
  return <PlaceholderPage href="/company/blog" />;
}
