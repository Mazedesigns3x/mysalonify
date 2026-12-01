import type { NextConfig } from "next";

const allowIndexing = process.env.ENABLE_INDEXING === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/": ["./content/framer/home.html"],
    "/demos/[slug]": ["./content/framer/demos/*.html"],
  },
  async redirects() {
    return [
      { source: "/demos/kronenklinge", destination: "/demos/atelier-barbers", permanent: false },
      { source: "/demos/atelier-lichtblick", destination: "/demos/scissor", permanent: false },
      { source: "/demos/kiezschnitt", destination: "/demos/strop", permanent: false },
      {
        source: "/demos/herrensalon-berliner-klassik",
        destination: "/demos/ace-barbers",
        permanent: false,
      },
      { source: "/demos/nordkante", destination: "/demos/silenus", permanent: false },
    ];
  },
  async headers() {
    const baseSecurityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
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
      {
        source: "/vergleich",
        headers: [
          ...baseSecurityHeaders,
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/eigenbau/:path*",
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
