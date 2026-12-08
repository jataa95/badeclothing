import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Images in /public are pre-compressed WebP, so serve them as-is and skip
  // the Vercel Image Optimization API (no transformation usage or limits).
  images: { unoptimized: true },
};

export default nextConfig;
