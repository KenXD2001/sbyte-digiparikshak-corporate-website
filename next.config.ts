import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Kept enabled with a strict CSP so SVG brand assets can be served safely
    // if they are ever added (current logos are PNG). Next.js blocks SVG by
    // default; this setting keeps embedded scripts from executing (see the
    // Next.js image docs). SVGs are served unoptimised automatically.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
