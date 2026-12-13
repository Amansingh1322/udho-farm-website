import type { Metadata } from "next"

import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { infrastructure } from "@/config/content"
import { photos } from "@/config/media"
import { createMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const metadata: Metadata = createMetadata({
  title: "Infrastructure",
  description:
    "Poultry housing, feeding systems, ventilation, biosecurity and water management at Udho Farm, photographed on site in Badehar, Una.",
  path: "/infrastructure",
})

export default function InfrastructurePage() {
  const withPhotos = infrastructure.filter((area) => area.photo)
  const textOnly = infrastructure.filter((area) => !area.photo)

  return (
    <>
      <PageIntro
        crumbs={[
          { label: "Our Farm", href: "/farm" },
          { label: "Infrastructure", href: "/infrastructure" },
        ]}
        eyebrow="Facilities"
        title="Infrastructure designed around bird comfort and biosecurity."
        lede="Every facility on this page is photographed at Udho Farm. Nothing here is a stock image or a render."
      />

      <section aria-label="Facilities" className="pb-24">
        <div className="container-page space-y-24 md:space-y-32">
          {withPhotos.map((area, index) => {
            const reverse = index % 2 === 1
            return (
              <Reveal key={area.title} className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
                <Photo
                  photo={photos[area.photo!]}
                  aspect={index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  priority={index === 0}
                  caption
                  className={cn("lg:col-span-8", reverse && "lg:order-2 lg:col-start-5")}
                />
                <div className={cn("lg:col-span-4", reverse && "lg:order-1 lg:col-start-1")}>
                  <p className="tabular text-[0.8125rem] font-semibold text-earth">{String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-4 text-title">{area.title}</h2>
                  <p className="mt-4 text-lede text-ink-soft">{area.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {textOnly.length > 0 ? (
        <section className="section-y bg-forest text-ivory" data-surface="dark" aria-label="Further facilities">
          <div className="container-page grid gap-12 md:grid-cols-2">
            {textOnly.map((area, index) => (
              <Reveal key={area.title} className="border-t border-line-dark pt-8">
                <p className="tabular text-[0.8125rem] text-gold">{String(withPhotos.length + index + 1).padStart(2, "0")}</p>
                <h2 className="mt-4 text-title text-ivory">{area.title}</h2>
                <p className="mt-4 max-w-lg text-lede text-ivory/75">{area.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <CtaBand
        title="Evaluating a grow-out partner?"
        body="We're happy to walk integrator teams through our housing and routines in person."
        primary={{ label: "Partnership enquiry", href: "/partnerships#enquiry" }}
        whatsappMessage="Hello Udho Farm, I'd like to discuss contract farming and see your facilities."
      />
    </>
  )
}
