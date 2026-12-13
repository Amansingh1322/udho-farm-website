import type { ReactNode } from "react"

import { Eyebrow } from "@/components/ui/eyebrow"
import { cn } from "@/lib/utils"

type Props = {
  eyebrow?: string
  title: ReactNode
  lede?: ReactNode
  tone?: "dark" | "light"
  align?: "start" | "center"
  as?: "h1" | "h2"
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, lede, tone = "dark", align = "start", as: Tag = "h2", className, id }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center [&_p.eyebrow]:justify-center", className)}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={cn("mt-5 text-headline", tone === "light" && "text-ivory")}>
        {title}
      </Tag>
      {lede ? (
        <p className={cn("mt-6 text-lede", tone === "dark" ? "text-ink-soft" : "text-ivory/80")}>{lede}</p>
      ) : null}
    </div>
  )
}
