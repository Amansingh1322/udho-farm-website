import type { NextConfig } from "next"

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ]
  },
  // Keep links from the previous version of the site working.
  async redirects() {
    return [
      { source: "/what-we-do", destination: "/products", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
      { source: "/careers", destination: "/contact?topic=careers", permanent: true },
      { source: "/schedule/visit", destination: "/contact?topic=visit", permanent: true },
      { source: "/schedule/training", destination: "/products/training-programmes#enquire", permanent: true },
      { source: "/schedule/consulting", destination: "/products/poultry-consulting#enquire", permanent: true },
      { source: "/schedule/:type*", destination: "/contact", permanent: true },
    ]
  },
}

export default nextConfig
