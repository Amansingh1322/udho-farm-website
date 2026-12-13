import { Eyebrow } from "@/components/ui/eyebrow"
import { Reveal } from "@/components/ui/reveal"
import { strengths } from "@/config/content"

export function Strengths() {
  return (
    <section className="section-y bg-forest text-ivory" data-surface="dark" aria-labelledby="strengths-heading">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <Eyebrow tone="light">Why choose us</Eyebrow>
            <h2 id="strengths-heading" className="mt-5 text-headline text-ivory">
              Standards you can see on every visit.
            </h2>
            <p className="mt-6 text-lede text-ivory/75">
              Partners trust us with their flocks because the fundamentals are done properly, every day, by people who
              care how the birds are raised.
            </p>
          </div>
        </div>
        <ol className="grid gap-x-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {strengths.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 2) * 0.08} className="border-t border-line-dark py-8">
              <p className="tabular font-display text-[2.5rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 text-xl text-ivory">{item.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ivory/70">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
