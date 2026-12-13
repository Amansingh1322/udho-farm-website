import type { Metadata } from "next"
import Image from "next/image"

import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { story } from "@/config/content"
import { photos, portraits } from "@/config/media"
import { site } from "@/config/site"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description: `Founded in ${site.foundingYear} on bare hillside in Una, Himachal Pradesh, Udho Farm is a professionally managed poultry farm built to set a benchmark for rural agriculture in India.`,
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "About Us", href: "/about" }]}
        eyebrow={`Est. ${site.foundingYear} · Badehar, Una`}
        title={
          <>
            A farm built from nothing,
            <br className="hidden md:block" /> to be measured against the best.
          </>
        }
        lede="Udho Farm is the work of a founder who came home with a clear idea: that a rural farm in Himachal Pradesh could be run with the professionalism of any modern business."
      />

      {/* Origin: full-bleed image with offset story */}
      <section aria-labelledby="origin-heading">
        <div className="container-page">
          <Photo photo={photos.poultryHousePanorama} aspect="aspect-[21/9]" sizes="100vw" priority caption />
        </div>
        <div className="container-page section-y grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Where it began</Eyebrow>
            <h2 id="origin-heading" className="mt-5 text-title">No electricity. No water. No flat land.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lede text-ink-soft lg:col-span-7 lg:col-start-6">
            {story.origin.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-y bg-sand" aria-labelledby="milestones-heading">
        <div className="container-page">
          <SectionHeading id="milestones-heading" eyebrow="Our journey" title="From groundbreaking to knowledge-sharing." />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-xs border border-forest/10 bg-forest/10 md:grid-cols-2 lg:grid-cols-4">
            {story.milestones.map((milestone, index) => (
              <Reveal as="li" key={milestone.title} delay={index * 0.08} className="flex flex-col bg-sand p-8">
                <p className="font-display text-4xl text-forest tabular">{milestone.year}</p>
                <h3 className="mt-10 text-lg">{milestone.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{milestone.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder */}
      <section className="section-y" aria-labelledby="founder-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <figure className="lg:sticky lg:top-36">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xs bg-forest">
                <Image
                  src={portraits.founder.src}
                  alt={portraits.founder.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover object-top grayscale-[0.9] contrast-[1.05] mix-blend-luminosity"
                />
              </div>
              <figcaption className="mt-4">
                <span className="block font-display text-xl text-forest">{site.founder.name}</span>
                <span className="text-[0.875rem] text-ink-mute">Founder, Udho Farm</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Eyebrow>A message from the founder</Eyebrow>
            <h2 id="founder-heading" className="mt-5 text-headline">&ldquo;We are not just raising poultry. We are raising standards.&rdquo;</h2>
            <div className="mt-10 space-y-6 text-lede text-ink-soft">
              {story.founderMessage.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="mt-12 border-y border-line py-10">
              <p className="font-display text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-snug text-forest italic">
                &ldquo;{story.founderQuote}&rdquo;
              </p>
              <footer className="mt-5 text-[0.875rem] text-ink-mute">{site.founder.name}</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-y bg-forest text-ivory" data-surface="dark" aria-labelledby="values-heading">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <SectionHeading id="values-heading" tone="light" eyebrow="What we stand for" title="Four commitments behind every flock." className="lg:col-span-5" />
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {story.values.map((value, index) => (
              <Reveal key={value.title} delay={(index % 2) * 0.08} className="border-t border-line-dark py-8">
                <dt className="flex items-baseline gap-4 font-display text-xl text-ivory">
                  <span className="tabular font-sans text-[0.8125rem] text-gold">{String(index + 1).padStart(2, "0")}</span>
                  {value.title}
                </dt>
                <dd className="mt-3 pl-9 text-[0.9375rem] leading-relaxed text-ivory/70">{value.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="See the farm for yourself."
        body="Visits are by appointment so that we can follow our biosecurity protocol. Tell us when you'd like to come."
        primary={{ label: "Request a visit", href: "/products/farm-visits#enquire" }}
        whatsappMessage="Hello Udho Farm, I'd like to arrange a farm visit."
      />
    </>
  )
}
