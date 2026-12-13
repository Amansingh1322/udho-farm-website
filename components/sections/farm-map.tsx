import { ArrowUpRight } from "lucide-react"

import { site } from "@/config/site"
import { addressLines, mapsDirectionsUrl, mapsEmbedUrl } from "@/lib/contact-links"
import { cn } from "@/lib/utils"

/** Google Maps embed (no API key needed), lazy-loaded, with an address card. */
export function FarmMap({ className }: { className?: string }) {
  return (
    <div className={cn("grid overflow-hidden rounded-xs border border-line bg-white/60 lg:grid-cols-5", className)}>
      <div className="relative aspect-[4/3] bg-sand lg:col-span-3 lg:aspect-auto lg:min-h-[26rem]">
        <iframe
          title={`Map showing the location of ${site.name}`}
          src={mapsEmbedUrl()}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[0.35]"
          allowFullScreen
        />
      </div>
      <div className="flex flex-col justify-between gap-8 p-8 lg:col-span-2">
        <div>
          <p className="eyebrow text-earth">Farm address</p>
          <address className="mt-4 font-display text-xl not-italic leading-snug text-forest">
            {addressLines().map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">{site.visitNotice}</p>
        </div>
        <a
          href={mapsDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start text-[0.9375rem] font-medium text-forest underline decoration-forest/30 underline-offset-[6px] hover:decoration-forest"
        >
          Get directions in Google Maps <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </div>
  )
}
