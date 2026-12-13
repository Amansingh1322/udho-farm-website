import type { Metadata } from "next"
import { Plus } from "lucide-react"

import { JsonLd } from "@/components/json-ld"
import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { faqs } from "@/config/content"
import { createMetadata, faqJsonLd } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Frequently Asked Questions",
  description: "Answers about contract poultry farming, bird welfare, farm visits, training, consulting and Udho Farm feed.",
  path: "/faq",
})

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageIntro
        crumbs={[{ label: "FAQ", href: "/faq" }]}
        eyebrow="Questions & answers"
        title="Frequently asked questions."
        lede="Straight answers about how Udho Farm works. If yours isn't here, ask us directly."
      />
      <section className="pb-24" aria-label="Questions">
        <div className="container-page max-w-4xl">
          <div className="border-t border-line">
            {faqs.map((item) => (
              <details key={item.question} name="faq" className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-7 font-display text-xl text-forest marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus aria-hidden className="mt-1 size-5 shrink-0 text-earth transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-3xl pb-8 text-lede text-ink-soft">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question?" body="Call, WhatsApp or send us a message and we'll get back to you." primary={{ label: "Contact us", href: "/contact" }} />
    </>
  )
}
