import type { Metadata } from "next"

import { LegalPage, type LegalSection } from "@/components/legal/legal-page"
import { site } from "@/config/site"
import { formatAddress, mailtoUrl } from "@/lib/contact-links"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How Udho Farm collects, uses and protects the personal information you share through this website, phone or WhatsApp.",
  path: "/privacy-policy",
})

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We collect personal information only when you choose to give it to us, for example when you:</p>
        <ul>
          <li>send an enquiry through a form on this website;</li>
          <li>contact us by phone, WhatsApp or email;</li>
          <li>register for a training programme, consultation or farm visit.</li>
        </ul>
        <p>This may include your name, email address, phone number, organisation, location, preferred dates and the content of your message.</p>
        <p>
          Like most websites, our hosting provider automatically records basic technical information such as IP address, browser
          type and pages requested, to keep the site secure and working. This website does not use advertising or third-party
          analytics cookies.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    body: (
      <ul>
        <li>to reply to your enquiry and provide the service you asked about;</li>
        <li>to arrange and manage training, consulting or visits;</li>
        <li>to protect the website and our forms against spam and abuse;</li>
        <li>to meet our legal obligations.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Sharing and disclosure",
    body: (
      <>
        <p>We do not sell, trade or rent your personal information. We share it only with:</p>
        <ul>
          <li>service providers who help us run the website and deliver email on our behalf, under appropriate confidentiality obligations;</li>
          <li>authorities, where we are legally required to do so;</li>
          <li>others, with your explicit consent.</li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-party services",
    body: (
      <p>
        Our contact page embeds Google Maps, and our WhatsApp links open WhatsApp. When you use them, Google and WhatsApp
        (Meta) may process data under their own privacy policies. Links to our social media profiles are governed by those
        platforms&apos; policies.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    body: <p>We keep personal information only for as long as needed to deal with your enquiry and any resulting relationship, or as required by law, after which it is deleted.</p>,
  },
  {
    id: "security",
    title: "Security",
    body: <p>We use reasonable technical and organisational measures to protect your information, including encrypted connections (HTTPS) for this website. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p>,
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <p>
        Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you may ask to access,
        correct or erase the personal information we hold about you, or withdraw consent you have given. Contact us using the
        details below and we will respond within a reasonable time.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Our services are intended for adults. We do not knowingly collect personal information from children.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top of this page shows when it last changed.</p>,
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        {site.legalName}, {formatAddress()}. Email{" "}
        <a href={mailtoUrl({ subject: "Privacy request" })}>{site.contact.email}</a> or call {site.contact.phoneDisplay}.
      </p>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="13 December 2026"
      intro="We respect your privacy. This policy explains what information Udho Farm collects through this website and how we use and protect it."
      sections={sections}
    />
  )
}
