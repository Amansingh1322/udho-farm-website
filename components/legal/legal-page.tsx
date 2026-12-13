import type { ReactNode } from "react"

import { PageIntro } from "@/components/sections/page-intro"

export type LegalSection = { id: string; title: string; body: ReactNode }

/** Long-form legal document with a sticky table of contents. */
export function LegalPage({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <PageIntro crumbs={[{ label: title, href: path }]} eyebrow={`Last updated ${updated}`} title={title} lede={intro} />
      <div className="container-page grid gap-12 pb-28 lg:grid-cols-12">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="lg:sticky lg:top-36">
            <p className="eyebrow text-earth">On this page</p>
            <ol className="mt-5 space-y-2.5 text-[0.875rem]">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="flex gap-3 text-ink-soft hover:text-forest">
                    <span className="tabular text-ink-mute">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <article className="max-w-prose space-y-14 lg:col-span-8 lg:col-start-5">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-32">
              <h2 id={`${section.id}-heading`} className="text-title">
                <span className="tabular mr-3 font-sans text-base text-earth">{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {section.body}
              </div>
            </section>
          ))}
        </article>
      </div>
    </>
  )
}
