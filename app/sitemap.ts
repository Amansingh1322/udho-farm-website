import type { MetadataRoute } from "next"

import { offerings } from "@/config/offerings"
import { site } from "@/config/site"

const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "yearly" },
  { path: "/farm", priority: 0.8, changeFrequency: "yearly" },
  { path: "/products", priority: 0.9, changeFrequency: "monthly" },
  { path: "/infrastructure", priority: 0.7, changeFrequency: "yearly" },
  { path: "/quality", priority: 0.7, changeFrequency: "yearly" },
  { path: "/sustainability", priority: 0.6, changeFrequency: "yearly" },
  { path: "/partnerships", priority: 0.9, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((page) => ({ url: `${site.url}${page.path === "/" ? "" : page.path}`, priority: page.priority, changeFrequency: page.changeFrequency })),
    ...offerings.map((offering) => ({
      url: `${site.url}/products/${offering.slug}`,
      priority: offering.status === "available" ? 0.8 : 0.5,
      changeFrequency: "monthly" as const,
    })),
  ]
}
