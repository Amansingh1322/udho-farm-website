import type { ReactNode } from "react"

import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs"
import { Eyebrow } from "@/components/ui/eyebrow"
import { cn } from "@/lib/utils"

type Props = {
  crumbs: Crumb[]
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  /** Content placed beside the heading on large screens (facts, actions). */
  aside?: ReactNode
  tone?: "ivory" | "sand" | "forest"
  children?: ReactNode
  className?: string
}

/** Opening block for inner pages: breadcrumbs, eyebrow, display heading and lede. */
export function PageIntro({ crumbs, eyebrow, title, lede, aside, tone = "ivory", children, className }: Props) {
  const dark = tone === "forest"
  return (
    <section
      className={cn(tone === "sand" && "bg-sand", dark && "bg-forest text-ivory", className)}
      data-surface={dark ? "dark" : undefined}
    >
      <div className="container-page pb-16 pt-10 md:pb-24 md:pt-14">
        <Breadcrumbs items={crumbs} tone={dark ? "light" : "dark"} />
        <div className={cn("mt-14 grid gap-10 md:mt-20", aside && "lg:grid-cols-12 lg:items-end")}>
          <div className={cn(aside && "lg:col-span-7")}>
            <Eyebrow tone={dark ? "light" : "dark"} className="animate-rise">
              {eyebrow}
            </Eyebrow>
            <h1 className={cn("mt-6 text-display", dark && "text-ivory")}>{title}</h1>
            {lede ? (
              <p
                className={cn("animate-rise mt-8 max-w-2xl text-lede", dark ? "text-ivory/80" : "text-ink-soft")}
                style={{ "--rise-delay": "0.15s" } as React.CSSProperties}
              >
                {lede}
              </p>
            ) : null}
          </div>
          {aside ? (
            <div className="animate-rise lg:col-span-4 lg:col-start-9" style={{ "--rise-delay": "0.25s" } as React.CSSProperties}>
              {aside}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}
