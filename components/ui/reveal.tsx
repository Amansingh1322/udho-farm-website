"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

type Props = {
  children: ReactNode
  className?: string
  /** Seconds. */
  delay?: number
  as?: "div" | "li" | "section" | "article" | "figure"
}

/**
 * Fades content up once as it enters the viewport.
 *
 * Content is only hidden when the `js` class is on <html> (set by an inline
 * script in the root layout), so it stays visible without JavaScript and for
 * crawlers. Reduced-motion preferences are honoured in CSS.
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.dataset.visible = ""
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      // @ts-expect-error -- ref type differs per intrinsic element; all are HTMLElement.
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
