import type { MetadataRoute } from "next";
import { allRoutes, siteConfig } from "@/lib/site";

const BASE_URL = siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = allRoutes();

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...routes.map((route) => ({
      url: `${BASE_URL}${route.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority:
        route.href === "/request-demo"
          ? 0.9
          : route.href === "/onboarding"
            ? 0.8
            : 0.7,
    })),
  ];
}
