import type { NextConfig } from "next";

const securityHeaders = [
  // Don't let other sites embed this site in a frame (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Only load scripts, styles, fonts and images from this site (plus Google Fonts)
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  // Don't let browsers guess file types
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Only send the bare domain when visitors follow a link to another site
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // This site doesn't need camera, microphone or location
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
