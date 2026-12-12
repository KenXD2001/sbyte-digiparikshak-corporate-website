import type { MetadataRoute } from "next";
import { products, solutions } from "@/lib/content";
import { env } from "@/lib/env";

// Base URL comes from the validated HOST/PORT env config — no per-request
// host resolution and no hardcoded fallback (see lib/env.ts).
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `http://${env.host}:${env.port}`;
  const paths = [
    "/",
    "/about",
    "/products",
    ...products.map((p) => `/products/${p.slug}`),
    "/solutions",
    ...solutions.map((s) => `/solutions/${s.slug}`),
    "/services",
    "/partner",
    "/careers",
    "/faq",
    "/contact",
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.7 : 0.9,
  }));
}
