"use client"

import { useId, useState, type ReactNode } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import Link from "next/link"

import { SocialIcon } from "@/components/icons/social"
import { Button } from "@/components/ui/button"
import {
  enquiryFieldsSchema,
  enquiryTopics,
  type EnquiryFields,
  type EnquiryFieldsInput,
  type EnquiryResponse,
  type EnquiryTopic,
} from "@/features/enquiry/schema"
import { whatsappUrl } from "@/lib/contact-links"
import { cn } from "@/lib/utils"

type Props = {
  defaultTopic?: EnquiryTopic
  /** Limit the topic choices; a single topic hides the selector. */
  topics?: EnquiryTopic[]
  submitLabel?: string
  /** Placeholder guiding what to write. */
  messagePlaceholder?: string
  tone?: "light" | "dark"
}

type Status = { kind: "idle" } | { kind: "success"; message: string } | { kind: "error"; message: string }

const showOrganisation: EnquiryTopic[] = ["partnership", "consulting", "training", "visit", "feed"]
const showLocation: EnquiryTopic[] = ["consulting", "feed", "training"]
const showDate: EnquiryTopic[] = ["visit", "training"]

export function EnquiryForm({
  defaultTopic = "general",
  topics = Object.keys(enquiryTopics) as EnquiryTopic[],
  submitLabel = "Send enquiry",
  messagePlaceholder = "Tell us what you're looking for",
  tone = "light",
}: Props) {
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const [startedAt] = useState(() => Date.now())
  const formId = useId()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFieldsInput, unknown, EnquiryFields>({
    resolver: zodResolver(enquiryFieldsSchema),
    mode: "onTouched",
    defaultValues: {
      topic: defaultTopic,
      name: "",
      email: "",
      phone: "",
      organisation: "",
      location: "",
      preferredDate: "",
      message: "",
      consent: false as unknown as true,
    },
  })

  const topic = useWatch({ control, name: "topic" }) as EnquiryTopic

  async function onSubmit(fields: EnquiryFields, event?: React.BaseSyntheticEvent) {
    setStatus({ kind: "idle" })
    const form = event?.target as HTMLFormElement | undefined
    const honeypot = (form?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? ""

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields, spam: { website: honeypot, startedAt } }),
      })
      const data = (await response.json().catch(() => null)) as EnquiryResponse | null

      if (!data) throw new Error("Invalid response")

      if (data.ok) {
        setStatus({ kind: "success", message: data.message })
        reset({ ...fields, name: "", email: "", phone: "", organisation: "", location: "", preferredDate: "", message: "", consent: false as unknown as true })
        return
      }

      if (data.fieldErrors) {
        for (const [name, messages] of Object.entries(data.fieldErrors)) {
          if (messages?.[0]) setError(name as keyof EnquiryFieldsInput, { message: messages[0] })
        }
      }
      setStatus({ kind: "error", message: data.message })
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach the server. Please check your connection, or contact us on WhatsApp.",
      })
    }
  }

  const dark = tone === "dark"
  const labelClass = cn("block text-[0.8125rem] font-medium tracking-[0.01em]", dark ? "text-ivory/85" : "text-ink")
  const inputClass = cn(
    "mt-2 block w-full rounded-xs border px-4 py-3 text-[0.9375rem] transition-[border-color,box-shadow] duration-200 placeholder:text-ink-mute/70 focus:outline-none focus-visible:outline-none",
    dark
      ? "border-ivory/20 bg-ivory/[0.06] text-ivory placeholder:text-ivory/40 focus:border-gold focus:shadow-[0_0_0_3px_rgb(197_164_109/0.25)]"
      : "border-line bg-white/70 text-ink focus:border-forest focus:shadow-[0_0_0_3px_rgb(22_58_36/0.12)]",
  )
  const invalidClass = "border-danger! focus:shadow-[0_0_0_3px_rgb(155_44_31/0.15)]!"

  if (status.kind === "success") {
    return (
      <div role="status" className={cn("rounded-xs border p-8", dark ? "border-gold/40 bg-ivory/[0.04]" : "border-success/25 bg-success/[0.05]")}>
        <CheckCircle2 aria-hidden className={cn("size-8", dark ? "text-gold" : "text-success")} />
        <p className={cn("mt-5 font-display text-2xl", dark ? "text-ivory" : "text-forest")}>Enquiry received</p>
        <p className={cn("mt-3 leading-relaxed", dark ? "text-ivory/80" : "text-ink-soft")}>{status.message}</p>
        <Button variant={dark ? "ghost-light" : "secondary"} className="mt-6" onClick={() => setStatus({ kind: "idle" })}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  const field = (
    name: keyof EnquiryFieldsInput,
    label: string,
    input: ReactNode,
    hint?: string,
  ) => {
    const error = errors[name]?.message
    return (
      <div>
        <label htmlFor={`${formId}-${name}`} className={labelClass}>
          {label}
        </label>
        {input}
        {hint && !error ? (
          <p id={`${formId}-${name}-hint`} className={cn("mt-1.5 text-xs", dark ? "text-ivory/55" : "text-ink-mute")}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p id={`${formId}-${name}-error`} className={cn("mt-1.5 text-[0.8125rem]", dark ? "text-[#f0b4a8]" : "text-danger")}>
            {String(error)}
          </p>
        ) : null}
      </div>
    )
  }

  const a11y = (name: keyof EnquiryFieldsInput, hasHint = false) => ({
    id: `${formId}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${formId}-${name}-error` : hasHint ? `${formId}-${name}-hint` : undefined,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6" aria-describedby={`${formId}-required`}>
      <p id={`${formId}-required`} className={cn("text-[0.8125rem]", dark ? "text-ivory/60" : "text-ink-mute")}>
        Fields marked <span aria-hidden>*</span><span className="sr-only">with an asterisk</span> are required.
      </p>

      {topics.length > 1 ? (
        field(
          "topic",
          "What is your enquiry about? *",
          <select {...register("topic")} {...a11y("topic")} className={cn(inputClass, "appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10", errors.topic && invalidClass)} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23718355' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")` }}>
            {topics.map((key) => (
              <option key={key} value={key} className="text-ink">
                {enquiryTopics[key]}
              </option>
            ))}
          </select>,
        )
      ) : (
        <input type="hidden" {...register("topic")} />
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {field("name", "Full name *", <input type="text" autoComplete="name" {...register("name")} {...a11y("name")} className={cn(inputClass, errors.name && invalidClass)} />)}
        {showOrganisation.includes(topic) || topic === "partnership"
          ? field(
              "organisation",
              topic === "partnership" ? "Company *" : "Organisation (optional)",
              <input type="text" autoComplete="organization" {...register("organisation")} {...a11y("organisation")} className={cn(inputClass, errors.organisation && invalidClass)} />,
            )
          : null}
        {field("email", "Email *", <input type="email" autoComplete="email" inputMode="email" {...register("email")} {...a11y("email")} className={cn(inputClass, errors.email && invalidClass)} />)}
        {field(
          "phone",
          "Phone / WhatsApp (optional)",
          <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" {...register("phone")} {...a11y("phone")} className={cn(inputClass, errors.phone && invalidClass)} />,
        )}
        {showLocation.includes(topic)
          ? field(
              "location",
              "Your location (optional)",
              <input type="text" autoComplete="address-level2" placeholder="Town, district" {...register("location")} {...a11y("location")} className={cn(inputClass, errors.location && invalidClass)} />,
            )
          : null}
        {showDate.includes(topic)
          ? field(
              "preferredDate",
              "Preferred date (optional)",
              <input type="date" min={new Date(startedAt + 2 * 86_400_000).toISOString().slice(0, 10)} {...register("preferredDate")} {...a11y("preferredDate", topic === "visit")} className={cn(inputClass, errors.preferredDate && invalidClass)} />,
              topic === "visit" ? "Visits need at least 48 hours' notice." : undefined,
            )
          : null}
      </div>

      {field(
        "message",
        "Message *",
        <textarea rows={5} placeholder={messagePlaceholder} {...register("message")} {...a11y("message")} className={cn(inputClass, "resize-y", errors.message && invalidClass)} />,
      )}

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input id={`${formId}-website`} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div>
        <label className={cn("flex items-start gap-3 text-[0.875rem] leading-relaxed", dark ? "text-ivory/80" : "text-ink-soft")}>
          <input
            type="checkbox"
            {...register("consent")}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
            className="mt-1 size-4 shrink-0 accent-forest"
          />
          <span>
            I agree that Udho Farm may use these details to reply to my enquiry, as described in the{" "}
            <Link href="/privacy-policy" className={cn("underline underline-offset-4", dark ? "decoration-ivory/40 hover:decoration-ivory" : "decoration-forest/30 hover:decoration-forest")}>
              Privacy Policy
            </Link>
            . *
          </span>
        </label>
        {errors.consent ? (
          <p id={`${formId}-consent-error`} className={cn("mt-1.5 text-[0.8125rem]", dark ? "text-[#f0b4a8]" : "text-danger")}>
            {String(errors.consent.message)}
          </p>
        ) : null}
      </div>

      {status.kind === "error" ? (
        <div role="alert" className={cn("flex gap-3 rounded-xs border p-4 text-[0.875rem]", dark ? "border-[#f0b4a8]/40 text-[#f6d0c8]" : "border-danger/25 bg-danger/[0.04] text-danger")}>
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          <p>{status.message}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant={dark ? "gold" : "primary"}
          size="lg"
          disabled={isSubmitting}
          icon={isSubmitting ? <Loader2 aria-hidden className="size-4 animate-spin" /> : undefined}
        >
          {isSubmitting ? "Sending…" : submitLabel}
        </Button>
        <a
          href={whatsappUrl(`Hello Udho Farm, I have an enquiry about ${enquiryTopics[topic] ?? "your farm"}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("inline-flex items-center gap-2 text-[0.875rem]", dark ? "text-ivory/75 hover:text-ivory" : "text-ink-soft hover:text-forest")}
        >
          <SocialIcon name="whatsapp" className="size-4" />
          Prefer WhatsApp? Message us directly
        </a>
      </div>
    </form>
  )
}
