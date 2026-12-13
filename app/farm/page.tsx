import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { CtaBand } from "@/components/sections/cta-band"
import { FarmMap } from "@/components/sections/farm-map"
import { PageIntro } from "@/components/sections/page-intro"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { photos } from "@/config/media"
import { site } from "@/config/site"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Our Farm",
  description:
    "Inside Udho Farm in Badehar, Una: a hillside poultry farm with fenced, biosecure grounds, spacious broiler housing and a daily routine built around bird health.",
  path: "/farm",
})

const rhythm = [
  { time: "Every day", title: "Health checks", body: "The team checks every flock daily for behaviour, comfort and signs of ill health." },
  { time: "Through the day", title: "Feed and water", body: "Feeders and drinkers are checked and topped up so every bird has easy access to feed and clean water." },
  { time: "Continuously", title: "Air, light and temperature", body: "Ventilation and conditions are adjusted to keep the housing fresh and the birds comfortable." },
  { time: "Every visit", title: "Biosecurity at the gate", body: "Controlled access, sanitisation and protective clothing for anyone entering bird areas." },
  { time: "Daily", title: "Records", body: "Health and performance are logged every day, so any change in a flock is spotted early." },
]

const explore = [
  { title: "Infrastructure", body: "Housing, feeding, ventilation and biosecurity.", href: "/infrastructure", photo: photos.broilerHouseInterior },
  { title: "Quality & standards", body: "How we protect bird health and consistency.", href: "/quality", photo: photos.flockCloseup },
  { title: "Farm gallery", body: "Photographs taken around the farm.", href: "/gallery", photo: photos.roofAtDusk },
]

export default function FarmPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Our Farm", href: "/farm" }]}
        eyebrow="Badehar · Una · Himachal Pradesh"
        title="A hillside, shaped into a working farm."
        lede="Udho Farm sits among wooded hills in Una district. Every terrace, wall and shed here was built for one purpose: raising healthy birds in clean, calm conditions."
        aside={
          <dl className="divide-y divide-line border-y border-line text-[0.9375rem]">
            {[
              ["Established", String(site.foundingYear)],
              ["Focus", "Contract broiler farming"],
              ["Visits", "By appointment, 48 hours' notice"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-3">
                <dt className="text-ink-mute">{label}</dt>
                <dd className="text-right text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="container-page grid gap-6 md:grid-cols-12">
        <Photo photo={photos.roofAtDusk} aspect="aspect-[4/3] md:aspect-auto md:h-full" sizes="(min-width: 768px) 58vw, 100vw" priority caption className="md:col-span-7" />
        <div className="grid gap-6 md:col-span-5">
          <Photo photo={photos.farmEntrance} aspect="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" caption />
          <Photo photo={photos.farmOffice} aspect="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" caption />
        </div>
      </div>

      {/* Daily rhythm */}
      <section className="section-y" aria-labelledby="rhythm-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <SectionHeading id="rhythm-heading" eyebrow="Life on the farm" title="A daily rhythm built around the birds." />
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {rhythm.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.05} className="grid gap-3 border-t border-line py-8 sm:grid-cols-[9rem_1fr] sm:gap-8 last:border-b">
                <p className="eyebrow pt-1.5 text-earth">{item.time}</p>
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* People */}
      <section className="section-y bg-forest text-ivory" data-surface="dark" aria-labelledby="people-heading">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <Eyebrow tone="light">People and community</Eyebrow>
            <h2 id="people-heading" className="mt-5 text-headline text-ivory">Livelihoods and skills for the villages around us.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lede text-ivory/80 lg:col-span-5 lg:col-start-8">
            <p>
              Udho Farm employs people from nearby villages and trains them in professional poultry management, so the
              farm builds skills and income locally as well as raising birds.
            </p>
            <p>Our workshops and visits extend that to new farmers and agriculture students from across the region.</p>
          </Reveal>
        </div>
      </section>

      {/* Location */}
      <section className="section-y" aria-labelledby="location-heading">
        <div className="container-page">
          <SectionHeading id="location-heading" eyebrow="Find us" title="Badehar, in the hills of Una district." />
          <FarmMap className="mt-12" />
        </div>
      </section>

      {/* Explore further */}
      <section className="pb-24" aria-label="Explore the farm">
        <ul className="container-page grid gap-10 md:grid-cols-3 md:gap-6">
          {explore.map((item, index) => (
            <Reveal as="li" key={item.href} delay={index * 0.08}>
              <Link href={item.href} className="group block">
                <div className="overflow-hidden rounded-xs">
                  <Photo photo={item.photo} aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" imageClassName="transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl">{item.title}</h2>
                    <p className="mt-1 text-[0.9375rem] text-ink-soft">{item.body}</p>
                  </div>
                  <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-forest transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Plan a visit to Udho Farm."
        body="Students, farmers and industry professionals are welcome by appointment."
        primary={{ label: "Request a visit", href: "/products/farm-visits#enquire" }}
        whatsappMessage="Hello Udho Farm, I'd like to arrange a farm visit."
      />
    </>
  )
}
