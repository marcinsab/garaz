import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Samodzielny serwer w .next/standalone: mały obraz Dockera bez node_modules.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
