import type { Metadata } from "next"
import Link from "next/link"

import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { ButtonLink } from "@/components/ui/button"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { offerings } from "@/config/offerings"
import { createMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const metadata: Metadata = createMetadata({
  title: "Products & Services",
  description:
    "Contract broiler farming for integrator companies, hands-on poultry training, consulting for new farms, educational visits, and Udho Farm poultry feed (coming soon).",
  path: "/products",
})

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Our Products", href: "/products" }]}
        eyebrow="Products & services"
        title="Professionally raised birds, and the know-how behind them."
        lede="Our core business is contract broiler farming: we raise birds for integrator companies and do not sell to the public. Around it, we share what we've learned with the next generation of poultry farmers."
        tone="sand"
      />

      <section aria-label="Catalogue" className="pb-8">
        <ol className="container-page">
          {offerings.map((offering, index) => {
            const reverse = index % 2 === 1
            return (
              <Reveal
                as="li"
                key={offering.slug}
                className="grid gap-10 border-b border-line py-16 last:border-b-0 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <div className={cn("lg:col-span-6", reverse && "lg:order-2 lg:col-start-7")}>
                  {offering.photo ? (
                    <Link href={`/products/${offering.slug}`} tabIndex={-1} aria-hidden className="group block overflow-hidden rounded-xs">
                      <Photo
                        photo={offering.photo}
                        aspect="aspect-[4/3]"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        priority={index === 0}
                        imageClassName="transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
                      />
                    </Link>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-between rounded-xs bg-forest p-10 text-ivory" data-surface="dark">
                      <p className="eyebrow text-gold">In development</p>
                      <p className="font-display text-[clamp(2rem,1.5rem+2vw,3.25rem)] leading-[1.05] text-ivory">
                        Udho Farm
                        <br />
                        <span className="italic text-gold-soft">Poultry Feed</span>
                      </p>
                      <p className="max-w-xs text-[0.9375rem] text-ivory/70">Formulations, pack sizes and launch date to be announced.</p>
                    </div>
                  )}
                </div>
                <div className={cn("lg:col-span-5", reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
                  <p className="tabular text-[0.8125rem] font-semibold text-earth">
                    {String(index + 1).padStart(2, "0")}
                    {offering.status === "coming-soon" ? " · Coming soon" : ""}
                  </p>
                  <h2 className="mt-4 text-title">
                    <Link href={`/products/${offering.slug}`} className="hover:text-forest-deep">
                      {offering.name}
                    </Link>
                  </h2>
                  <p className="mt-5 text-lede text-ink-soft">{offering.summary}</p>
                  <p className="mt-6 text-[0.875rem] text-ink-mute">
                    <span className="font-medium text-ink">For: </span>
                    {offering.audience}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <ButtonLink href={`/products/${offering.slug}#enquire`} arrow>
                      {offering.enquiryLabel}
                    </ButtonLink>
                    <ButtonLink href={`/products/${offering.slug}`} variant="text">
                      Details
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        body="Tell us about your farm, company or course and we'll point you in the right direction."
        primary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  )
}
