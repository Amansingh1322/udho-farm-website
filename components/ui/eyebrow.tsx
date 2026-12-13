import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Small uppercase label with a gold rule, used above headings. */
export function Eyebrow({ children, tone = "dark", className }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "dark" ? "text-earth" : "text-gold-soft",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-8", tone === "dark" ? "bg-gold" : "bg-gold/70")} />
      {children}
    </p>
  )
}
