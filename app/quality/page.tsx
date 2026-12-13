import type { Metadata } from "next"
import { Check } from "lucide-react"

import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { ProcessTimeline } from "@/components/sections/process-timeline"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { strengths } from "@/config/content"
import { photos } from "@/config/media"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Quality & Standards",
  description:
    "How Udho Farm protects bird health and flock consistency: strict biosecurity, daily health monitoring, veterinary partnership and scientific nutrition.",
  path: "/quality",
})

const biosecurity = [
  "Controlled access to bird areas, with visits booked in advance",
  "Protective clothing and disinfection for anyone entering",
  "Regular sanitisation of housing and equipment",
  "Clean litter and fresh, clean drinking water",
  "Strict hygiene protocols followed by every team member",
]

const monitoring = [
  { title: "Daily checks", body: "Every flock is checked every day for behaviour, comfort and early signs of illness." },
  { title: "Detailed records", body: "Health and performance are recorded every day, so problems are spotted early." },
  { title: "Veterinary support", body: "We work closely with veterinary specialists for preventive care and prompt treatment." },
]

export default function QualityPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Quality & Standards", href: "/quality" }]}
        eyebrow="Quality assurance"
        title="Quality is a routine, not a claim."
        lede="Healthy, uniform flocks come from doing the fundamentals properly every day. This is how we protect bird health and give our partners consistent results."
        tone="sand"
      />

      {/* Biosecurity */}
      <section className="section-y" aria-labelledby="biosecurity-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <Photo photo={photos.farmEntrance} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" caption />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading id="biosecurity-heading" eyebrow="01 · Biosecurity" title="Keeping disease out starts at the gate." />
            <ul className="mt-10 space-y-4">
              {biosecurity.map((item) => (
                <li key={item} className="flex gap-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-olive" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Monitoring */}
      <section className="section-y bg-forest text-ivory" data-surface="dark" aria-labelledby="monitoring-heading">
        <div className="container-page">
          <SectionHeading id="monitoring-heading" tone="light" eyebrow="02 · Health monitoring" title="Eyes on every flock, every day." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xs bg-line-dark md:grid-cols-3">
            {monitoring.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.08} className="bg-forest p-8 md:p-10">
                <p className="tabular font-display text-3xl text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 text-xl text-ivory">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ivory/70">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Nutrition and housing */}
      <section className="section-y" aria-labelledby="conditions-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="conditions-heading" eyebrow="03 · Conditions" title="Space, air, feed and water, done right." />
            <p className="mt-6 text-lede text-ink-soft">
              Birds that are comfortable grow evenly. Our housing and feeding routines are built to keep stress low and
              access easy for every bird.
            </p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {strengths.slice(3).map((item) => (
              <Reveal as="li" key={item.title} className="border-t border-line py-7">
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{item.body}</p>
              </Reveal>
            ))}
            <Reveal as="li" className="border-t border-line py-7 sm:col-span-2">
              <Photo photo={photos.flockCloseup} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 45vw, 100vw" caption />
            </Reveal>
          </ul>
        </div>
      </section>

      <div className="bg-sand">
        <ProcessTimeline />
      </div>

      <section className="section-y" aria-labelledby="transparency-heading">
        <div className="container-page max-w-3xl text-center">
          <Eyebrow className="justify-center">Transparency</Eyebrow>
          <h2 id="transparency-heading" className="mt-5 text-title">See our standards first-hand.</h2>
          <p className="mt-5 text-lede text-ink-soft">
            Partners and prospective partners are welcome to visit by appointment and see these routines for themselves.
          </p>
        </div>
      </section>

      <CtaBand
        title="Talk to us about quality."
        body="Questions about our protocols, records or housing? We'll answer them directly."
        primary={{ label: "Contact the farm", href: "/contact" }}
      />
    </>
  )
}
