import { enquiryTopics, type EnquiryFields } from "@/features/enquiry/schema"

const labels: Record<Exclude<keyof EnquiryFields, "consent">, string> = {
  topic: "Topic",
  name: "Name",
  email: "Email",
  phone: "Phone",
  organisation: "Organisation",
  location: "Location",
  preferredDate: "Preferred date",
  message: "Message",
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function rows(enquiry: EnquiryFields) {
  return (Object.keys(labels) as (keyof typeof labels)[])
    .map((key) => {
      const raw = key === "topic" ? enquiryTopics[enquiry.topic] : enquiry[key]
      return raw ? ([labels[key], String(raw)] as const) : null
    })
    .filter((row): row is readonly [string, string] => row !== null)
}

/** Strip characters that could break or inject into an email header. */
function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, " ").slice(0, 120)
}

export function buildEnquiryEmail(enquiry: EnquiryFields) {
  const subject = headerSafe(
    `Website enquiry: ${enquiryTopics[enquiry.topic]} from ${enquiry.name}${enquiry.organisation ? ` (${enquiry.organisation})` : ""}`,
  )
  const lines = rows(enquiry)
  const text = lines.map(([label, value]) => `${label}: ${value}`).join("\n")
  const html = `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${lines
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="color:#555;white-space:nowrap">${escapeHtml(label)}</th><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>`

  return { subject, text, html }
}
