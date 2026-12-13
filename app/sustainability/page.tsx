import type { Metadata } from "next"

import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { sustainability } from "@/config/content"
import { photos } from "@/config/media"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Sustainability & Animal Welfare",
  description:
    "Water conservation, litter-to-fertiliser recycling, energy efficiency, animal welfare and local employment: Udho Farm's approach to responsible poultry farming.",
  path: "/sustainability",
})

const groups = [
  { title: "Land & resources", items: sustainability.slice(0, 3) },
  { title: "Animals & people", items: sustainability.slice(3) },
]

export default function SustainabilityPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Sustainability", href: "/sustainability" }]}
        eyebrow="Sustainability & animal welfare"
        title="Responsible by design, on land we shaped ourselves."
        lede="Having built this farm from bare hillside, we know what every litre of water and every unit of power takes to bring here. Using them carefully is simply good farming."
        tone="forest"
      />

      <div className="bg-forest pb-16" data-surface="dark">
        <div className="container-page">
          <Photo photo={photos.roofAtDusk} aspect="aspect-[21/9]" sizes="100vw" priority caption tone="light" />
        </div>
      </div>

      {groups.map((group, groupIndex) => (
        <section key={group.title} className="section-y odd:bg-ivory even:bg-sand" aria-labelledby={`group-${groupIndex}`}>
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>{`0${groupIndex + 1}`}</Eyebrow>
              <h2 id={`group-${groupIndex}`} className="mt-5 text-headline">{group.title}</h2>
            </div>
            <ul className="lg:col-span-7 lg:col-start-6">
              {group.items.map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 0.06} className="grid gap-3 border-t border-forest/15 py-10 last:border-b sm:grid-cols-[1fr_1.4fr] sm:gap-10">
                  <h3 className="text-title">{item.title}</h3>
                  <p className="text-lede text-ink-soft">{item.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section-y" aria-labelledby="next-heading">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>What&apos;s next</Eyebrow>
            <h2 id="next-heading" className="mt-5 text-headline">Our next steps.</h2>
          </div>
          <ul className="space-y-5 text-lede text-ink-soft lg:col-span-5 lg:col-start-8">
            <li className="border-l-2 border-gold pl-5">Evaluating renewable energy, such as solar power, for the farm.</li>
            <li className="border-l-2 border-gold pl-5">An on-site feed unit to shorten supply chains for local farmers.</li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Share our approach to responsible farming?"
        body="We welcome conversations with partners, institutions and farmers who care how poultry is raised."
        primary={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  )
}
