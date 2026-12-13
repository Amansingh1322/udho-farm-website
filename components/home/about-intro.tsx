import { ButtonLink } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { Photo } from "@/components/ui/photo"
import { Reveal } from "@/components/ui/reveal"
import { story } from "@/config/content"
import { photos } from "@/config/media"
import { site } from "@/config/site"

export function AboutIntro() {
  return (
    <section className="section-y" aria-labelledby="about-heading">
      <div className="container-page grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <Reveal className="lg:col-span-5">
          <Eyebrow>About Udho Farm</Eyebrow>
          <h2 id="about-heading" className="mt-5 text-headline">
            No power, no water, no flat land. Just a hillside and a standard to keep.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6 text-lede text-ink-soft lg:col-span-6 lg:col-start-7 lg:pt-12">
          <p>{story.origin[0]}</p>
          <p>{story.origin[2]}</p>
          <ButtonLink href="/about" variant="text" arrow>
            Read our story
          </ButtonLink>
        </Reveal>

        <Reveal className="relative lg:col-span-8">
          <Photo photo={photos.poultryHousePanorama} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 66vw, 100vw" caption />
        </Reveal>

        <Reveal delay={0.15} className="flex flex-col justify-between gap-10 lg:col-span-4">
          <Photo photo={photos.farmEntrance} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" caption />
          <blockquote className="border-l-2 border-gold pl-6">
            <p className="font-display text-xl leading-snug text-forest italic">&ldquo;{story.founderQuote}&rdquo;</p>
            <footer className="mt-4 text-[0.875rem] text-ink-mute">
              {site.founder.name}, {site.founder.role}
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
