import { describe, expect, it } from "vitest"

import { mailtoUrl, telUrl, whatsappUrl } from "@/lib/contact-links"

describe("contact links", () => {
  it("builds a WhatsApp link with an encoded prefilled message", () => {
    expect(whatsappUrl("Hello & welcome?", "+91 80911 22984")).toBe(
      "https://wa.me/918091122984?text=Hello%20%26%20welcome%3F",
    )
    expect(whatsappUrl(undefined, "918091122984")).toBe("https://wa.me/918091122984")
  })

  it("builds a tel link from a formatted number", () => {
    expect(telUrl("91 80911-22984")).toBe("tel:+918091122984")
  })

  it("builds a mailto link with spaces encoded as %20", () => {
    expect(mailtoUrl({ subject: "Farm visit" }, "a@b.com")).toBe("mailto:a@b.com?subject=Farm%20visit")
    expect(mailtoUrl({}, "a@b.com")).toBe("mailto:a@b.com")
  })
})
