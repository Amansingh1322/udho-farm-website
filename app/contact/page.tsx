import type { Metadata } from "next"
import { Suspense } from "react"
import { Clock, Mail, Phone } from "lucide-react"

import { SocialIcon } from "@/components/icons/social"
import { FarmMap } from "@/components/sections/farm-map"
import { PageIntro } from "@/components/sections/page-intro"
import { site } from "@/config/site"
import { EnquiryForm } from "@/features/enquiry/enquiry-form"
import { TopicEnquiryForm } from "@/features/enquiry/topic-enquiry-form"
import { mailtoUrl, telUrl, whatsappUrl } from "@/lib/contact-links"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description: `Call, WhatsApp or email Udho Farm, or send an enquiry. Farm address: Badehar, Una, Himachal Pradesh. ${site.responseTime}`,
  path: "/contact",
})

const channels = [
  {
    label: "Call us",
    value: site.contact.phoneDisplay,
    href: telUrl(),
    icon: <Phone aria-hidden className="size-5" />,
  },
  {
    label: "WhatsApp",
    value: "Message us instantly",
    href: whatsappUrl("Hello Udho Farm, I have an enquiry."),
    icon: <SocialIcon name="whatsapp" className="size-5" />,
  },
  {
    label: "Email",
    value: site.contact.email,
    href: mailtoUrl({ subject: "Enquiry from the website" }),
    icon: <Mail aria-hidden className="size-5" />,
  },
]

export default function ContactPage() {

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Contact Us", href: "/contact" }]}
        eyebrow="Contact"
        title="Let's talk."
        lede={`Whether you're an integrator, a new farmer or a student, we'd like to hear from you. ${site.responseTime}`}
      />

      <section aria-label="Ways to reach us" className="container-page pb-20">
        <ul className="grid gap-px overflow-hidden rounded-xs border border-line bg-line md:grid-cols-3">
          {channels.map((channel) => (
            <li key={channel.label} className="bg-ivory">
              <a
                href={channel.href}
                {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-start gap-5 p-8 transition-colors hover:bg-sand"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xs bg-forest text-ivory">{channel.icon}</span>
                <span>
                  <span className="eyebrow block text-earth">{channel.label}</span>
                  <span className="mt-2 block break-all font-display text-xl text-forest">{channel.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-y bg-sand" aria-labelledby="form-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="form-heading" className="text-headline">Send an enquiry</h2>
            <p className="mt-6 text-lede text-ink-soft">Choose a topic and we&apos;ll route your message to the right person.</p>
            <div className="mt-12 space-y-8 text-[0.9375rem]">
              <div>
                <h3 className="eyebrow flex items-center gap-2 font-sans text-earth">
                  <Clock aria-hidden className="size-3.5" /> Business hours
                </h3>
                <dl className="mt-4 space-y-2 text-ink-soft">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6 border-b border-forest/10 pb-2">
                      <dt>{h.days}</dt>
                      <dd className="tabular">{h.opens} – {h.closes}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="border-l-2 border-gold pl-4 leading-relaxed text-ink-soft">{site.visitNotice}</p>
            </div>
          </div>
          <div className="rounded-xs border border-line bg-ivory p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <Suspense fallback={<EnquiryForm />}>
              <TopicEnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="section-y" aria-labelledby="map-heading">
        <div className="container-page">
          <h2 id="map-heading" className="text-headline">Visit the farm</h2>
          <FarmMap className="mt-10" />
        </div>
      </section>
    </>
  )
}
