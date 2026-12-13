import { ButtonLink } from "@/components/ui/button"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { sustainability } from "@/config/content"
import { photos } from "@/config/media"

export function SustainabilityPreview() {
  return (
    <section className="section-y bg-sand" aria-labelledby="sustainability-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <Photo photo={photos.farmOffice} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" caption className="lg:sticky lg:top-36" />
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="sustainability-heading"
            eyebrow="Sustainability & animal welfare"
            title="Farming that leaves the land, and the village, better off."
          />
          <ul className="mt-12 divide-y divide-forest/10 border-y border-forest/10">
            {sustainability.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.05} className="grid gap-2 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-soft">{item.body}</p>
              </Reveal>
            ))}
          </ul>
          <ButtonLink href="/sustainability" variant="secondary" arrow className="mt-10">
            Our sustainability commitments
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
