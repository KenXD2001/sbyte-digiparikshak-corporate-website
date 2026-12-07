import type { MetadataRoute } from "next";
import { site, solutions, products } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/solutions", "/products", "/sectors", "/process", "/faq", "/contact", "/request-demo", "/privacy", "/terms"];
  const dynamic = [
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
  ];
  return [...staticRoutes, ...dynamic].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
