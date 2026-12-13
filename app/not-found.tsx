import type { Metadata } from "next"
import Link from "next/link"

import { ButtonLink } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"
import { navigation } from "@/config/site"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-6 text-display">This path leads off the farm.</h1>
          <p className="mt-8 max-w-xl text-lede text-ink-soft">
            The page you&apos;re looking for has moved or no longer exists. Let&apos;s get you back on track.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact us
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Popular pages" className="lg:col-span-4 lg:col-start-9">
          <p className="eyebrow text-earth">Popular pages</p>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {navigation.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex justify-between py-3 text-[0.9375rem] text-ink-soft hover:text-forest">
                  {item.label} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
