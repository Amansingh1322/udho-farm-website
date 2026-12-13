import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Logo } from "@/components/layout/logo"
import { SocialIcon } from "@/components/icons/social"
import { footerNavigation, site } from "@/config/site"
import { offerings } from "@/config/offerings"
import { addressLines, mailtoUrl, mapsDirectionsUrl, telUrl, whatsappUrl } from "@/lib/contact-links"

function FooterHeading({ children }: { children: string }) {
  return <h2 className="eyebrow font-sans text-gold">{children}</h2>
}

const linkClass = "link-underline text-ivory/75 transition-colors hover:text-ivory"

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-forest-deep text-ivory" data-surface="dark">
      {/* Closing call to action */}
      <div className="border-b border-line-dark">
        <div className="container-page flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-tight text-ivory">
            Looking for a disciplined grow-out partner in Himachal Pradesh?
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
            <a href={whatsappUrl("Hello Udho Farm, I'd like to discuss a partnership.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gold-soft hover:text-ivory">
              <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
            </a>
            <a href={telUrl()} className="inline-flex items-center gap-2 text-gold-soft hover:text-ivory">
              Call {site.contact.phoneDisplay}
            </a>
            <Link href="/partnerships#enquiry" className="inline-flex items-center gap-1.5 text-gold-soft hover:text-ivory">
              Send an enquiry <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/70">
            A professionally managed contract broiler farm in Una, Himachal Pradesh, built from bare hillside in {site.foundingYear}.
          </p>
          <ul className="mt-8 flex gap-2" aria-label="Social media">
            {site.social.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${social.label}`}
                  className="inline-flex size-10 items-center justify-center rounded-xs border border-line-dark text-ivory/75 transition-colors hover:border-gold hover:text-gold-soft"
                >
                  <SocialIcon name={social.icon} className="size-[1.125rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Company" className="lg:col-span-2">
          <FooterHeading>Company</FooterHeading>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {footerNavigation.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
            {footerNavigation.standards.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products and services" className="lg:col-span-3">
          <FooterHeading>Products & Services</FooterHeading>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {offerings.map((offering) => (
              <li key={offering.slug}>
                <Link href={`/products/${offering.slug}`} className={linkClass}>
                  {offering.name}
                </Link>
                {offering.status === "coming-soon" ? <span className="ml-2 whitespace-nowrap text-xs text-gold">Coming soon</span> : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <FooterHeading>Visit & Contact</FooterHeading>
          <address className="mt-5 space-y-4 text-[0.9375rem] not-italic text-ivory/75">
            <p>
              {addressLines().map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <a href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-gold-soft hover:text-ivory">
                Get directions <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            </p>
            <p>
              <a href={telUrl()} className={linkClass}>{site.contact.phoneDisplay}</a>
              <br />
              <a href={mailtoUrl({ subject: "Enquiry from the website" })} className={linkClass}>{site.contact.email}</a>
            </p>
            <dl className="space-y-1">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="tabular">{h.opens}–{h.closes}</dd>
                </div>
              ))}
            </dl>
          </address>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-page flex flex-col gap-4 py-6 text-[0.8125rem] text-ivory/60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p className="sm:order-last lg:order-none">
            Developed and managed by{" "}
            <a href="https://vedaspring.com" target="_blank" rel="noopener" className="link-underline text-ivory/80 hover:text-gold-soft">
              VedaSpring.com
            </a>
          </p>
          <ul className="flex gap-6">
            {footerNavigation.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline hover:text-ivory">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
