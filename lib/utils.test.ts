import { describe, expect, it } from "vitest"

import { cn } from "@/lib/utils"

describe("cn", () => {
  it("keeps custom font sizes alongside text colours", () => {
    expect(cn("text-headline", "text-ivory")).toBe("text-headline text-ivory")
    expect(cn("text-lede text-ink-soft")).toBe("text-lede text-ink-soft")
  })

  it("still resolves conflicting utilities", () => {
    expect(cn("text-title", "text-headline")).toBe("text-headline")
    expect(cn("px-2", "px-4")).toBe("px-4")
  })
})
