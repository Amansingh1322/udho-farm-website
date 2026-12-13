import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { ButtonLink } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Reveal } from "@/components/ui/reveal"
import { partnerAudiences } from "@/config/content"

export function PartnershipBand() {
  return (
    <section className="section-y bg-forest-deep text-ivory" data-surface="dark" aria-labelledby="partnership-heading">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">Business partnerships</Eyebrow>
            <h2 id="partnership-heading" className="mt-5 text-headline text-ivory">
              Grow with a farm that treats your flock as its reputation.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <ButtonLink href="/partnerships#enquiry" variant="gold" size="lg" arrow>
              Partnership enquiry
            </ButtonLink>
            <ButtonLink href="/partnerships" variant="ghost-light" size="lg">
              How we partner
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-16 grid border-t border-line-dark md:grid-cols-2 lg:grid-cols-4">
          {partnerAudiences.map((audience, index) => (
            <Reveal as="li" key={audience.title} delay={index * 0.08} className="border-b border-line-dark md:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
              <Link href={audience.href} className="group flex h-full flex-col py-8 transition-colors hover:bg-ivory/[0.04] md:p-8 lg:py-10">
                <span className="flex items-start justify-between gap-6">
                  <h3 className="text-xl text-ivory">{audience.title}</h3>
                  <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-gold/70 transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </span>
                <span aria-hidden className="mt-6 block h-px w-8 bg-gold/50 transition-[width] duration-500 ease-out-quart group-hover:w-16" />
                <p className="mt-6 flex-1 text-[0.9375rem] leading-relaxed text-ivory/70">{audience.body}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
