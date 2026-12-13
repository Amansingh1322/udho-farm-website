import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { PageIntro } from "@/components/sections/page-intro"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { partnerAudiences, strengths } from "@/config/content"
import { getOffering } from "@/config/offerings"
import { site } from "@/config/site"
import { EnquiryForm } from "@/features/enquiry/enquiry-form"
import { telUrl, whatsappUrl } from "@/lib/contact-links"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Partnerships",
  description:
    "Partner with Udho Farm: contract broiler grow-out for poultry integrators, consulting for new farms, training for institutions, and early access to Udho Farm feed.",
  path: "/partnerships",
})

export default function PartnershipsPage() {
  const contract = getOffering("contract-broiler-farming")
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Partnerships", href: "/partnerships" }]}
        eyebrow="Business partnerships"
        title="A grow-out partner that protects your flock, and your name."
        lede="We work with poultry integrators, institutions and farmers who value professional management and transparent routines. Here's who we partner with, and how."
        tone="forest"
        aside={
          <div className="space-y-3 text-[0.9375rem] text-ivory/80">
            <p>Prefer to talk first?</p>
            <a href={telUrl()} className="block font-display text-2xl text-ivory hover:text-gold-soft">{site.contact.phoneDisplay}</a>
            <a href={whatsappUrl("Hello Udho Farm, I'd like to discuss a partnership.")} target="_blank" rel="noopener noreferrer" className="link-underline text-gold-soft">
              Message us on WhatsApp
            </a>
          </div>
        }
      />

      {/* Audiences */}
      <section className="section-y" aria-labelledby="audiences-heading">
        <div className="container-page">
          <SectionHeading id="audiences-heading" eyebrow="Who we work with" title="Four ways to work with Udho Farm." />
          <ul className="mt-14 border-t border-line">
            {partnerAudiences.map((audience, index) => (
              <Reveal as="li" key={audience.title} delay={index * 0.05} className="border-b border-line">
                <Link href={audience.href} className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-6">
                  <span className="tabular text-[0.8125rem] font-semibold text-earth md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-title transition-transform duration-500 ease-out-quart group-hover:translate-x-1 md:col-span-5">{audience.title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-soft md:col-span-5">{audience.body}</p>
                  <ArrowUpRight aria-hidden className="size-5 text-forest transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:col-span-1 md:justify-self-end" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* For integrators */}
      {contract ? (
        <section className="section-y bg-sand" aria-labelledby="integrators-heading">
          <div className="container-page grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading id="integrators-heading" eyebrow="For poultry integrators" title="What you supply, what we deliver." />
              <dl className="mt-10 divide-y divide-forest/10 border-y border-forest/10">
                {contract.facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[0.875rem] text-ink-mute">{fact.label}</dt>
                    <dd className="text-[0.9375rem] text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h3 className="eyebrow text-earth">Why integrators choose us</h3>
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {strengths.map((item) => (
                  <li key={item.title} className="border-t border-forest/15 py-6">
                    <p className="font-display text-lg text-forest">{item.title}</p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* Enquiry */}
      <section id="enquiry" className="section-y scroll-mt-28 bg-forest-deep text-ivory" data-surface="dark" aria-labelledby="enquiry-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="light">Partnership enquiry</Eyebrow>
            <h2 id="enquiry-heading" className="mt-5 text-headline text-ivory">Start the conversation.</h2>
            <p className="mt-6 text-lede text-ivory/75">
              Tell us about your company and what you&apos;re looking for. {site.responseTime}
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm
              tone="dark"
              defaultTopic="partnership"
              topics={["partnership", "consulting", "training", "feed"]}
              submitLabel="Send partnership enquiry"
              messagePlaceholder="Company, region, and what you'd like to discuss"
            />
          </div>
        </div>
      </section>
    </>
  )
}
