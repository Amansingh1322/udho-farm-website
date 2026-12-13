import Image from "next/image"

import { ButtonLink } from "@/components/ui/button"
import { photos } from "@/config/media"
import { HeroScene } from "@/features/farm-scene/hero-scene"
import { site } from "@/config/site"

const facts = [
  { label: "Established", value: String(site.foundingYear) },
  { label: "Grow-out cycle", value: "~45 days" },
  { label: "Location", value: "Una, Himachal Pradesh" },
]

export function Hero() {
  const photo = photos.broilerHouseInterior
  return (
    <section className="relative isolate flex min-h-[min(52rem,calc(100svh-4.5rem))] flex-col overflow-hidden bg-forest-deep text-ivory md:min-h-[min(54rem,calc(100svh-6.75rem))]" data-surface="dark">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        placeholder="blur"
        quality={80}
        sizes="100vw"
        className="animate-settle -z-20 object-cover object-[50%_60%]"
      />
      {/* Interactive 3D model of the farm, layered over the photo once loaded */}
      <HeroScene />
      {/* Scrim for legible text over the photograph */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(14_38_23/0.5)_0%,rgb(14_38_23/0.15)_35%,rgb(14_38_23/0.92)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(14_38_23/0.6)_0%,rgb(14_38_23/0)_55%)] md:block" />

      <div className="container-page relative flex flex-1 flex-col justify-end pb-10 pt-[38svh] md:pb-14 md:pt-24">
        <div className="max-w-4xl">
          <p className="eyebrow animate-rise flex items-center gap-3 text-gold-soft">
            <span aria-hidden className="h-px w-8 bg-gold" />
            Contract broiler farming · Himachal Pradesh
          </p>
          <h1 className="mt-7 text-display text-ivory">
            Nurturing Life.
            <br />
            <span className="italic text-gold-soft">Delivering Quality.</span>
          </h1>
          <p className="animate-rise mt-8 max-w-2xl text-lede text-ivory/85" style={{ "--rise-delay": "0.2s" } as React.CSSProperties}>
            Committed to responsible poultry farming and exceptional quality, raising healthy, well-managed birds for
            India&apos;s leading poultry companies on a farm we built from bare hillside.
          </p>
          <div className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ "--rise-delay": "0.3s" } as React.CSSProperties}>
            <ButtonLink href="/products" variant="gold" size="lg" arrow>
              Explore Our Products
            </ButtonLink>
            <ButtonLink href="/farm" variant="ghost-light" size="lg">
              Discover Our Farm
            </ButtonLink>
          </div>
        </div>

        <dl className="animate-rise mt-16 grid grid-cols-1 gap-4 border-t border-ivory/20 pt-6 sm:grid-cols-3 md:mt-24" style={{ "--rise-delay": "0.45s" } as React.CSSProperties}>
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-4 sm:block">
              <dt className="eyebrow text-[0.6875rem] text-ivory/60">{fact.label}</dt>
              <dd className="font-display text-lg text-ivory sm:mt-2 sm:text-xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
