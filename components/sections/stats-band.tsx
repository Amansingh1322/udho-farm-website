import { Counter } from "@/components/ui/counter"
import { Reveal } from "@/components/ui/reveal"
import { stats } from "@/config/site"
import { cn } from "@/lib/utils"

/** Business figures. Only stats with a confirmed value are rendered. */
export function StatsBand({ className }: { className?: string }) {
  const confirmed = stats.filter((stat): stat is typeof stat & { value: number } => stat.value !== null)
  if (confirmed.length === 0) return null

  return (
    <section aria-label="Udho Farm at a glance" className={cn("border-y border-line bg-ivory", className)}>
      <dl className="container-page grid divide-y md:[&>*:first-child]:pl-0 divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {confirmed.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.1} className="flex flex-col py-10 md:px-6 md:py-14 lg:px-10">
            <dt className="eyebrow order-2 mt-5 text-earth">{stat.label}</dt>
            <dd className="order-1 whitespace-nowrap font-display text-[clamp(2.75rem,1.6rem+3.5vw,4.75rem)] leading-none tracking-[-0.03em] text-forest tabular">
              <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} plain={stat.value > 1900 && stat.value < 2100} />
            </dd>
            <dd className="order-3 mt-2 max-w-xs text-[0.9375rem] text-ink-soft">{stat.note}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
