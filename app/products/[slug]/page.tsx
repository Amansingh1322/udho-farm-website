import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"

import { SocialIcon } from "@/components/icons/social"
import { JsonLd } from "@/components/json-ld"
import { PageIntro } from "@/components/sections/page-intro"
import { ButtonLink } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { getOffering, offerings } from "@/config/offerings"
import { site } from "@/config/site"
import { EnquiryForm } from "@/features/enquiry/enquiry-form"
import type { EnquiryTopic } from "@/features/enquiry/schema"
import { telUrl, whatsappUrl } from "@/lib/contact-links"
import { createMetadata, offeringJsonLd } from "@/lib/seo"

const topicFor: Record<string, EnquiryTopic> = {
  "contract-broiler-farming": "partnership",
  "training-programmes": "training",
  "poultry-consulting": "consulting",
  "farm-visits": "visit",
  "poultry-feed": "feed",
}

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return offerings.map((offering) => ({ slug: offering.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const offering = getOffering(slug)
  if (!offering) return {}
  return createMetadata({ title: offering.name, description: offering.summary, path: `/products/${offering.slug}` })
}

export default async function OfferingPage({ params }: Props) {
  const { slug } = await params
  const offering = getOffering(slug)
  if (!offering) notFound()

  const topic = topicFor[offering.slug] ?? "general"
  const others = offerings.filter((item) => item.slug !== offering.slug)

  return (
    <>
      <JsonLd data={offeringJsonLd(offering)} />
      <PageIntro
        crumbs={[
          { label: "Our Products", href: "/products" },
          { label: offering.name, href: `/products/${offering.slug}` },
        ]}
        eyebrow={offering.status === "coming-soon" ? "Coming soon" : offering.audience}
        title={offering.name}
        lede={offering.summary}
        aside={
          <div className="flex flex-col gap-3">
            <ButtonLink href="#enquire" size="lg" arrow>
              {offering.enquiryLabel}
            </ButtonLink>
            <ButtonLink href={whatsappUrl(offering.whatsappMessage)} variant="secondary" size="lg" icon={<SocialIcon name="whatsapp" className="size-4" />}>
              Ask on WhatsApp
            </ButtonLink>
          </div>
        }
      />

      {offering.photo ? (
        <div className="container-page">
          <Photo photo={offering.photo} aspect="aspect-[16/9] lg:aspect-[21/9]" sizes="100vw" priority caption />
        </div>
      ) : null}

      {/* Overview and key facts */}
      <section className="section-y" aria-labelledby="overview-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Overview</Eyebrow>
            <h2 id="overview-heading" className="sr-only">Overview</h2>
            <p className="mt-6 font-display text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] leading-[1.4] text-forest">{offering.intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <h2 className="eyebrow text-earth">At a glance</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {offering.facts.map((fact) => (
                <div key={fact.label} className="py-4">
                  <dt className="text-[0.8125rem] text-ink-mute">{fact.label}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-y bg-sand" aria-labelledby="highlights-heading">
        <div className="container-page">
          <h2 id="highlights-heading" className="max-w-2xl text-headline">
            {offering.status === "coming-soon" ? "Why we're building it" : "What's included"}
          </h2>
          <ul className="mt-14 grid gap-x-10 md:grid-cols-2">
            {offering.highlights.map((item, index) => (
              <Reveal as="li" key={item.title} delay={(index % 2) * 0.08} className="grid grid-cols-[3rem_1fr] border-t border-forest/15 py-8">
                <span className="tabular text-[0.8125rem] font-semibold text-earth">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Steps */}
      {offering.steps ? (
        <section className="section-y bg-forest text-ivory" data-surface="dark" aria-labelledby="steps-heading">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow tone="light">How it works</Eyebrow>
              <h2 id="steps-heading" className="mt-5 text-headline text-ivory">A cycle, step by step.</h2>
            </div>
            <ol className="lg:col-span-7 lg:col-start-6">
              {offering.steps.map((step, index) => (
                <Reveal as="li" key={step} delay={index * 0.05} className="flex gap-6 border-t border-line-dark py-6 last:border-b">
                  <span className="tabular font-display text-2xl text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <p className="pt-1 text-lg text-ivory/85">{step}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Enquiry */}
      <section id="enquire" className="section-y scroll-mt-28" aria-labelledby="enquire-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Enquire</Eyebrow>
            <h2 id="enquire-heading" className="mt-5 text-headline">{offering.enquiryLabel}.</h2>
            <p className="mt-6 text-lede text-ink-soft">{site.responseTime}</p>
            <ul className="mt-10 space-y-4 text-[0.9375rem]">
              <li>
                <a href={telUrl()} className="link-underline text-forest">Call {site.contact.phoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappUrl(offering.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="link-underline text-forest">
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-xs border border-line bg-white/60 p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm defaultTopic={topic} topics={[topic]} submitLabel={offering.enquiryLabel} messagePlaceholder={`Tell us about your ${topic === "partnership" ? "company and placement plans" : "needs"}`} />
          </div>
        </div>
      </section>

      {/* Other offerings */}
      <section className="border-t border-line py-20" aria-labelledby="related-heading">
        <div className="container-page">
          <h2 id="related-heading" className="eyebrow text-earth">More from Udho Farm</h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-xs border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <li key={item.slug} className="bg-ivory">
                <Link href={`/products/${item.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-sand">
                  <span className="font-display text-lg text-forest">{item.name}</span>
                  <span className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-ink-soft">{item.summary}</span>
                  <ArrowUpRight aria-hidden className="mt-6 size-4 text-forest transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
