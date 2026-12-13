import { describe, expect, it } from "vitest"

import { buildEnquiryEmail } from "@/features/enquiry/email"
import { createRateLimiter } from "@/features/enquiry/rate-limit"
import { enquiryFieldsSchema } from "@/features/enquiry/schema"
import { checkSpam, MIN_FILL_TIME_MS } from "@/features/enquiry/spam"

const valid = {
  topic: "general",
  name: "Asha Verma",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  message: "I'd like to know more about your training programmes.",
  consent: true,
}

describe("enquiryFieldsSchema", () => {
  it("accepts a valid enquiry and normalises empty optionals", () => {
    const result = enquiryFieldsSchema.safeParse({ ...valid, organisation: "", location: "  " })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.organisation).toBeUndefined()
      expect(result.data.location).toBeUndefined()
    }
  })

  it.each([
    ["email", { email: "not-an-email" }],
    ["name", { name: "A" }],
    ["message", { message: "short" }],
    ["phone", { phone: "call me" }],
    ["consent", { consent: false }],
    ["topic", { topic: "eggs" }],
  ])("rejects an invalid %s", (field, override) => {
    const result = enquiryFieldsSchema.safeParse({ ...valid, ...override })
    expect(result.success).toBe(false)
    if (!result.success) expect(result.error.issues.some((issue) => issue.path[0] === field)).toBe(true)
  })

  it("requires an organisation for partnership enquiries", () => {
    const missing = enquiryFieldsSchema.safeParse({ ...valid, topic: "partnership" })
    expect(missing.success).toBe(false)
    const present = enquiryFieldsSchema.safeParse({ ...valid, topic: "partnership", organisation: "Acme Poultry" })
    expect(present.success).toBe(true)
  })
})

describe("checkSpam", () => {
  const now = 1_000_000
  const message = "Hello there, genuine question."

  it("passes a normal human submission", () => {
    expect(checkSpam({ startedAt: now - 20_000, message }, now)).toEqual({ spam: false })
  })

  it("flags a filled honeypot", () => {
    expect(checkSpam({ website: "http://spam", startedAt: now - 20_000, message }, now)).toMatchObject({ reason: "honeypot" })
  })

  it("flags submissions faster than a human could type", () => {
    expect(checkSpam({ startedAt: now - (MIN_FILL_TIME_MS - 1), message }, now)).toMatchObject({ reason: "too-fast" })
  })

  it("flags stale or future timestamps", () => {
    expect(checkSpam({ startedAt: now - 2 * 24 * 60 * 60 * 1000, message }, now)).toMatchObject({ reason: "stale" })
    expect(checkSpam({ startedAt: now + 60_000, message }, now)).toMatchObject({ reason: "too-fast" })
  })

  it("flags link-stuffed messages", () => {
    const links = "see http://a.com http://b.com www.c.com"
    expect(checkSpam({ startedAt: now - 20_000, message: links }, now)).toMatchObject({ reason: "links" })
  })
})

describe("createRateLimiter", () => {
  it("allows up to the limit, then blocks until the window resets", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1_000 })
    expect(check("ip", 0).allowed).toBe(true)
    expect(check("ip", 10).allowed).toBe(true)
    const blocked = check("ip", 20)
    expect(blocked.allowed).toBe(false)
    expect(blocked.retryAfterMs).toBe(980)
    expect(check("other-ip", 20).allowed).toBe(true)
    expect(check("ip", 1_000).allowed).toBe(true)
  })
})

describe("buildEnquiryEmail", () => {
  it("escapes HTML and strips newlines from the subject", () => {
    const parsed = enquiryFieldsSchema.parse({
      ...valid,
      name: "Eve\r\nBcc: x@y.z",
      message: "<script>alert('x')</script> please reply",
    })
    const email = buildEnquiryEmail(parsed)
    expect(email.subject).not.toMatch(/[\r\n]/)
    expect(email.html).not.toContain("<script>")
    expect(email.html).toContain("&lt;script&gt;")
    expect(email.text).toContain("Topic: General enquiry")
  })
})

describe("enquiryFieldsSchema organisation rule", () => {
  it("reports a missing company alongside other errors", () => {
    const result = enquiryFieldsSchema.safeParse({ ...valid, topic: "partnership", email: "bad" })
    expect(result.success).toBe(false)
    if (!result.success) {
      const fields = result.error.issues.map((issue) => issue.path[0])
      expect(fields).toContain("organisation")
      expect(fields).toContain("email")
    }
  })
})
