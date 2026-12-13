import Link from "next/link"

import { site } from "@/config/site"
import { cn } from "@/lib/utils"

/** Typographic wordmark: a serif name with a small founding line. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className={cn("group inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" aria-hidden className="size-9 shrink-0">
        <rect width="40" height="40" rx="2" className={tone === "dark" ? "fill-forest" : "fill-ivory"} />
        <path
          d="M12 10v12.5a8 8 0 0 0 16 0V10"
          fill="none"
          strokeWidth="2.6"
          className={tone === "dark" ? "stroke-ivory" : "stroke-forest"}
        />
        <circle cx="20" cy="31.5" r="1.6" className="fill-gold" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.375rem] font-medium tracking-[-0.01em]", tone === "dark" ? "text-forest" : "text-ivory")}>
          Udho Farm
        </span>
        <span className={cn("eyebrow mt-1.5 text-[0.5625rem] tracking-[0.24em]", tone === "dark" ? "text-earth" : "text-gold-soft")}>
          Una · Est. {site.foundingYear}
        </span>
      </span>
    </Link>
  )
}
