"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

const FarmScene = dynamic(() => import("@/features/farm-scene/farm-scene"), { ssr: false })

type NavigatorWithHints = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }

/**
 * Decides whether this device should get the 3D scene. The hero photograph
 * stays underneath as the instant first paint and as the fallback for
 * reduced motion, data saver, low-memory devices or missing WebGL.
 */
function canRender3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
  const nav = navigator as NavigatorWithHints
  if (nav.connection?.saveData) return false
  if ((nav.deviceMemory ?? 4) < 2) return false
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"))
  } catch {
    return false
  }
}

export function HeroScene() {
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!canRender3D()) return
    // Load after the page is interactive so the 3D bundle never competes with first paint.
    const start = () => setEnabled(true)
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(start, 1200)
    return () => clearTimeout(id)
  }, [])

  if (!enabled) return null

  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 -z-10 transition-opacity duration-[1600ms] ease-out-quart", ready ? "opacity-100" : "opacity-0")}
    >
      <FarmScene onReady={() => setReady(true)} />
    </div>
  )
}
