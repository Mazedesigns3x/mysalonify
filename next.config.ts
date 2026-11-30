import type { NextConfig } from "next";

const allowIndexing = process.env.ENABLE_INDEXING === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    const baseSecurityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
    ];

    return [
      {
        source: "/(.*)",
        headers: [
          ...baseSecurityHeaders,
          {
            key: "X-Robots-Tag",
            value: allowIndexing ? "index, follow" : "noindex, nofollow",
          },
        ],
      },
      {
        source: "/demos/:path*",
        headers: [
          ...baseSecurityHeaders,
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
