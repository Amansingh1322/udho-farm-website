import { Resend } from "resend"

import { site } from "@/config/site"
import { buildEnquiryEmail } from "@/features/enquiry/email"
import type { EnquiryFields } from "@/features/enquiry/schema"

export type DeliveryResult = { ok: true; mode: "email" | "logged" } | { ok: false; reason: "not-configured" | "provider-error" }

/**
 * Sends an enquiry to the farm's inbox through Resend.
 *
 * Without RESEND_API_KEY, development builds log the enquiry so the forms
 * can be exercised locally; production builds report "not-configured" so
 * visitors are pointed to phone and WhatsApp instead of losing a message.
 */
export async function deliverEnquiry(enquiry: EnquiryFields): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY
  const email = buildEnquiryEmail(enquiry)

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] RESEND_API_KEY not set; logging instead of sending.\n" + `${email.subject}\n${email.text}`)
      return { ok: true, mode: "logged" }
    }
    console.error("[enquiry] RESEND_API_KEY is not configured; enquiry could not be delivered.")
    return { ok: false, reason: "not-configured" }
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.ENQUIRY_FROM_EMAIL || `${site.name} Website <onboarding@resend.dev>`,
    to: process.env.ENQUIRY_TO_EMAIL || site.contact.email,
    replyTo: enquiry.email,
    subject: email.subject,
    text: email.text,
    html: email.html,
  })

  if (error) {
    console.error("[enquiry] Resend rejected the message:", error.name, error.message)
    return { ok: false, reason: "provider-error" }
  }
  return { ok: true, mode: "email" }
}
