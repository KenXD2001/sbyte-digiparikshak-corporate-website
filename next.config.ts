import type { NextConfig } from "next";
// Validate HOST/PORT/MODE from .env at config load — loud throw if missing/invalid.
import "./lib/env";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
