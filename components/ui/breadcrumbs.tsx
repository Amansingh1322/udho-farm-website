import Link from "next/link"

import { JsonLd } from "@/components/json-ld"
import { breadcrumbJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

export type Crumb = { label: string; href: string }

export function Breadcrumbs({ items, tone = "dark", className }: { items: Crumb[]; tone?: "dark" | "light"; className?: string }) {
  const trail = [{ label: "Home", href: "/" }, ...items]
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem]", tone === "dark" ? "text-ink-mute" : "text-ivory/70")}>
          {trail.map((crumb, index) => {
            const last = index === trail.length - 1
            return (
              <li key={crumb.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={tone === "dark" ? "text-ink" : "text-ivory"}>
                    {crumb.label}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.href} className="link-underline hover:text-current">
                      {crumb.label}
                    </Link>
                    <span aria-hidden>/</span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
