"use client"

import { useEffect, useRef, useState } from "react"

type Props = {
  value: number
  prefix?: string
  suffix?: string
  className?: string
  /** Render without thousands separators and count only the last few steps (for years). */
  plain?: boolean
}

const DURATION_MS = 1600
const easeOutQuart = (t: number) => 1 - (1 - t) ** 4

/**
 * Counts up to `value` once when scrolled into view. The final value is
 * server-rendered (and always available to screen readers), so nothing
 * depends on JavaScript; reduced-motion users see the number immediately.
 */
export function Counter({ value, prefix = "", suffix = "", className, plain = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)
  const format = (n: number) => (plain ? String(Math.round(n)) : Math.round(n).toLocaleString("en-IN"))

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const from = plain ? Math.max(0, value - 30) : 0
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / DURATION_MS)
          setDisplay(from + (value - from) * easeOutQuart(progress))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        setDisplay(from)
        frame = requestAnimationFrame(tick)
      },
      { rootMargin: "0px 0px -15% 0px" },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, plain])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>
        {prefix}
        {format(display)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {format(value)}
        {suffix}
      </span>
    </span>
  )
}
