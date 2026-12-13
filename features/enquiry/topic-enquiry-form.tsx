"use client"

import { useSearchParams } from "next/navigation"

import { EnquiryForm } from "@/features/enquiry/enquiry-form"
import { enquiryTopics, type EnquiryTopic } from "@/features/enquiry/schema"

/** Enquiry form that preselects its topic from `?topic=`, so links like /contact?topic=visit open the right form. */
export function TopicEnquiryForm() {
  const requested = useSearchParams().get("topic")
  const topic: EnquiryTopic = requested && requested in enquiryTopics ? (requested as EnquiryTopic) : "general"
  return <EnquiryForm key={topic} defaultTopic={topic} />
}
