import type { NextConfig } from "next";

// The site is exported as plain static files and served by Cloudflare.
// Security headers live in public/_headers (Cloudflare reads that file).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
