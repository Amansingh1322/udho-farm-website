import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/ui/section-heading"
import { process } from "@/config/content"

/** Six-step farm-to-partner process: a horizontal rail on desktop, a vertical rail on mobile. */
export function ProcessTimeline({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section-y" aria-labelledby={heading ? "process-heading" : undefined}>
      <div className="container-page">
        {heading ? (
          <SectionHeading
            id="process-heading"
            eyebrow="Farm to partner"
            title="One disciplined cycle, about 45 days, repeated without shortcuts."
            lede="Every flock follows the same sequence, from a disinfected shed to a market-ready hand-over."
          />
        ) : null}
        <ol className="relative mt-16 grid gap-0 md:mt-20 md:grid-cols-2 md:gap-x-12 xl:grid-cols-6 xl:gap-6">
          <span aria-hidden className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-line md:hidden xl:block xl:inset-x-0 xl:top-[0.6875rem] xl:bottom-auto xl:h-px xl:w-auto" />
          {process.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.08} className="relative pb-10 pl-12 last:pb-0 xl:pb-0 xl:pl-0 xl:pt-12">
              <span aria-hidden className="absolute left-0 top-0 flex size-[1.375rem] items-center justify-center bg-ivory xl:top-0">
                <span className="absolute inset-[0.3125rem] rotate-45 border border-gold" />
                <span className="relative size-1.5 rotate-45 bg-forest" />
              </span>
              <p className="tabular text-[0.8125rem] font-semibold text-earth">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-xl">{step.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
