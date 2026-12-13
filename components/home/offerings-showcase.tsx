import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { ButtonLink } from "@/components/ui/button"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { photos } from "@/config/media"
import { offerings } from "@/config/offerings"

export function OfferingsShowcase() {
  const [featured, ...rest] = offerings
  if (!featured) return null

  return (
    <section className="section-y bg-sand" aria-labelledby="offerings-heading">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="offerings-heading"
            eyebrow="Our products & services"
            title="What we raise, and what we share."
            lede="Udho Farm grows broilers under contract for integrator companies. We don't sell retail. Around that core, we pass on what we know through training, consulting and visits."
          />
          <ButtonLink href="/products" variant="secondary" arrow className="self-start lg:self-auto">
            View all
          </ButtonLink>
        </div>

        {/* Featured offering */}
        <Reveal className="mt-16 grid gap-10 border-t border-forest/15 pt-10 lg:grid-cols-12 lg:gap-12">
          {featured.photo ? (
            <Photo photo={photos.flockCloseup} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" className="lg:col-span-7" />
          ) : null}
          <div className="flex flex-col lg:col-span-5">
            <p className="tabular text-[0.8125rem] font-semibold text-earth">01 · Core business</p>
            <h3 className="mt-4 text-title">{featured.name}</h3>
            <p className="mt-5 text-lede text-ink-soft">{featured.summary}</p>
            <dl className="mt-8 divide-y divide-forest/10 border-y border-forest/10 text-[0.9375rem]">
              {featured.facts.slice(0, 3).map((fact) => (
                <div key={fact.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-ink-mute">{fact.label}</dt>
                  <dd className="text-right text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
              <ButtonLink href={`/products/${featured.slug}#enquire`} arrow>
                {featured.enquiryLabel}
              </ButtonLink>
              <ButtonLink href={`/products/${featured.slug}`} variant="text">
                How it works
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        {/* Index of other offerings */}
        <ul className="mt-16 border-t border-forest/15">
          {rest.map((offering, index) => (
            <Reveal as="li" key={offering.slug} delay={index * 0.06} className="border-b border-forest/15">
              <Link
                href={`/products/${offering.slug}`}
                className="group grid gap-3 py-8 transition-colors md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="tabular text-[0.8125rem] font-semibold text-earth md:col-span-1">{String(index + 2).padStart(2, "0")}</span>
                <span className="font-display text-2xl text-forest transition-transform duration-500 ease-out-quart group-hover:translate-x-1 md:col-span-4">
                  {offering.name}
                  {offering.status === "coming-soon" ? (
                    <span className="eyebrow mt-2 block text-[0.625rem] text-earth">Coming soon</span>
                  ) : null}
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-ink-soft md:col-span-6">{offering.summary}</span>
                <span className="flex items-center gap-2 text-[0.875rem] font-medium text-forest md:col-span-1 md:justify-end">
                  <span className="md:sr-only">{offering.enquiryLabel}</span>
                  <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
