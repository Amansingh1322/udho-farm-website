import Image from "next/image"

import { ButtonLink } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Reveal } from "@/components/ui/reveal"
import { infrastructure } from "@/config/content"
import { photos } from "@/config/media"

/**
 * A full-bleed photograph carries the section heading, followed by an index of
 * every facility area. One image only, so the homepage never repeats a photo.
 */
export function InfrastructurePreview() {
  const photo = photos.roofAtDusk
  return (
    <section className="pb-[clamp(3.5rem,2rem+4vw,6rem)]" aria-labelledby="infrastructure-heading">
      <div className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-forest-deep text-ivory md:min-h-[36rem] lg:min-h-[44rem]" data-surface="dark">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          quality={80}
          className="-z-20 object-cover object-[50%_40%]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-forest-deep from-10% via-forest-deep/60 to-forest-deep/10" />
        <div className="container-page grid gap-8 pt-40 pb-12 md:pb-16 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">Our infrastructure</Eyebrow>
            <h2 id="infrastructure-heading" className="mt-5 text-headline text-ivory">
              Built for clean, controlled, calm conditions.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.9375rem] leading-relaxed text-ivory/75">
              Every photograph on this site was taken at Udho Farm, including this one: {photo.caption.toLowerCase()}.
            </p>
            <ButtonLink href="/infrastructure" variant="ghost-light" arrow className="mt-6">
              Explore the facilities
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="container-page">
        <ul className="grid border-b border-line md:grid-cols-2 lg:grid-cols-3">
          {infrastructure.map((area, index) => (
            <Reveal
              as="li"
              key={area.title}
              delay={(index % 3) * 0.06}
              className="border-t border-line py-9 first:border-t-0 md:pr-10 md:[&:nth-child(2)]:border-t-0 lg:py-12 lg:[&:nth-child(3)]:border-t-0"
            >
              <h3 className="text-xl">{area.title}</h3>
              <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-ink-soft">{area.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
