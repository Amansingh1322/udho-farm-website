import { NextResponse } from "next/server"
import { z } from "zod"

import { site } from "@/config/site"
import { deliverEnquiry } from "@/features/enquiry/deliver"
import { createRateLimiter } from "@/features/enquiry/rate-limit"
import { enquiryFieldsSchema, enquiryRequestSchema, type EnquiryResponse } from "@/features/enquiry/schema"
import { checkSpam } from "@/features/enquiry/spam"

const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })
const MAX_BODY_BYTES = 16 * 1024

const fallbackContact = `Please call or WhatsApp us on ${site.contact.phoneDisplay}, or email ${site.contact.email}.`

function reply(body: EnquiryResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers })
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return forwarded || request.headers.get("x-real-ip") || "unknown"
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return true // Non-browser clients; protected by validation, spam checks and rate limit.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host")
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return reply({ ok: false, message: "Request not allowed." }, 403)
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (contentLength > MAX_BODY_BYTES) {
    return reply({ ok: false, message: "Your message is too large to send." }, 413)
  }

  const limit = limiter(clientKey(request))
  if (!limit.allowed) {
    return reply(
      { ok: false, message: `You've sent several enquiries in a short time. Please try again later. ${fallbackContact}` },
      429,
      { "Retry-After": String(Math.ceil(limit.retryAfterMs / 1000)) },
    )
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return reply({ ok: false, message: "We couldn't read your submission. Please try again." }, 400)
  }

  const envelope = enquiryRequestSchema.safeParse(json)
  if (!envelope.success) {
    return reply({ ok: false, message: "We couldn't read your submission. Please refresh the page and try again." }, 400)
  }

  const parsed = enquiryFieldsSchema.safeParse(envelope.data.fields)
  if (!parsed.success) {
    return reply(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      422,
    )
  }

  const verdict = checkSpam({ ...envelope.data.spam, message: parsed.data.message })
  if (verdict.spam) {
    console.warn(`[enquiry] Discarded likely spam (${verdict.reason}).`)
    // Respond as if successful so bots get no signal to adapt.
    return reply({ ok: true, message: "Thank you, your enquiry has been received." }, 200)
  }

  const result = await deliverEnquiry(parsed.data)
  if (!result.ok) {
    return reply({ ok: false, message: `Sorry, we couldn't send your enquiry just now. ${fallbackContact}` }, 503)
  }

  return reply(
    { ok: true, message: `Thank you, ${parsed.data.name.split(" ")[0]}. We've received your enquiry. ${site.responseTime}` },
    200,
  )
}
