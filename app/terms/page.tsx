import type { Metadata } from "next"
import Link from "next/link"

import { LegalPage, type LegalSection } from "@/components/legal/legal-page"
import { site } from "@/config/site"
import { formatAddress, mailtoUrl } from "@/lib/contact-links"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Terms governing use of the Udho Farm website and enquiries made through it.",
  path: "/terms",
})

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    body: <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>,
  },
  {
    id: "information",
    title: "Information on this website",
    body: (
      <p>
        We aim to keep the information on this website accurate and current, but it is provided for general information only.
        Descriptions of services, fees and availability may change and do not constitute an offer. Details are confirmed in
        writing when we agree to work together.
      </p>
    ),
  },
  {
    id: "enquiries",
    title: "Enquiries and agreements",
    body: (
      <p>
        Submitting an enquiry does not create a contract. Contract farming arrangements, training, consulting and visits are
        governed by the specific terms we agree with you. Farm visits are subject to our biosecurity requirements and may be
        rescheduled or refused to protect bird health.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <ul>
        <li>Do not use the site or its forms for unlawful purposes, spam or to submit false information.</li>
        <li>Do not attempt to gain unauthorised access to, or disrupt, the website or its infrastructure.</li>
      </ul>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: <p>The text, photographs, design and branding on this website belong to {site.legalName} unless stated otherwise, and may not be reproduced without our written permission.</p>,
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    body: <p>Links to third-party websites, such as Google Maps, WhatsApp or social media, are provided for convenience. We are not responsible for their content or practices.</p>,
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: <p>To the extent permitted by law, {site.legalName} is not liable for any loss arising from use of, or reliance on, this website.</p>,
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle personal information.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: <p>These terms are governed by the laws of India. Disputes are subject to the jurisdiction of the courts of Una, Himachal Pradesh.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        {site.legalName}, {formatAddress()}. <a href={mailtoUrl({ subject: "Website terms" })}>{site.contact.email}</a>
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      updated="13 December 2026"
      intro="These terms govern your use of the Udho Farm website. Please read them alongside our Privacy Policy."
      sections={sections}
    />
  )
}
