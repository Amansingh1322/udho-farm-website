import { z } from "zod"

export const enquiryTopics = {
  general: "General enquiry",
  partnership: "Contract farming partnership",
  training: "Training programmes",
  consulting: "Poultry consulting",
  visit: "Farm visit",
  feed: "Poultry feed (register interest)",
  careers: "Careers and employment",
} as const

export type EnquiryTopic = keyof typeof enquiryTopics

const topicKeys = Object.keys(enquiryTopics) as [EnquiryTopic, ...EnquiryTopic[]]

/** Topics where we need to know which organisation is asking. */
const organisationRequired: EnquiryTopic[] = ["partnership"]

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: `Please keep this under ${max} characters.` })
    .optional()
    .transform((value) => (value ? value : undefined))

/** Fields the visitor fills in. Shared by the client form and the server. */
export const enquiryFieldsSchema = z
  .object({
    topic: z.enum(topicKeys, { error: "Please choose what your enquiry is about." }),
    name: z
      .string()
      .trim()
      .min(2, { error: "Please enter your name." })
      .max(80, { error: "Please keep your name under 80 characters." }),
    email: z.string().trim().pipe(z.email({ error: "Please enter a valid email address." })),
    phone: z
      .string()
      .trim()
      .optional()
      .transform((value) => (value ? value : undefined))
      .refine((value) => !value || /^\+?[\d\s()-]{7,20}$/.test(value), {
        error: "Please enter a valid phone number.",
      }),
    organisation: optionalText(120),
    location: optionalText(120),
    preferredDate: optionalText(40),
    message: z
      .string()
      .trim()
      .min(10, { error: "Please tell us a little more (at least 10 characters)." })
      .max(2000, { error: "Please keep your message under 2,000 characters." }),
    consent: z.literal(true, { error: "Please agree so that we can reply to you." }),
  })
  .refine(
    (data) => !organisationRequired.includes(data.topic) || Boolean(data.organisation?.trim()),
    {
      path: ["organisation"],
      error: "Please tell us which company you represent.",
      // Run even when other fields are invalid, so every error shows on the first attempt.
      when: (payload) => typeof payload.value === "object" && payload.value !== null,
    },
  )

export type EnquiryFieldsInput = z.input<typeof enquiryFieldsSchema>
export type EnquiryFields = z.output<typeof enquiryFieldsSchema>

/** Hidden anti-spam fields added by the form. */
export const spamFieldsSchema = z.object({
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().optional(),
  /** Timestamp (ms) of when the form was rendered. */
  startedAt: z.number().int().nonnegative(),
})

export const enquiryRequestSchema = z.object({
  fields: z.unknown(),
  spam: spamFieldsSchema,
})

export type EnquiryResponse =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> }
