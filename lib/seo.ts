import type { Metadata } from "next"

import { site } from "@/config/site"
import type { Offering } from "@/config/offerings"
import { absoluteUrl } from "@/lib/utils"

type PageMeta = {
  title: string
  description: string
  path: string
  /** Absolute or root-relative image URL; defaults to the generated Open Graph image. */
  image?: string
  noIndex?: boolean
}

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function createMetadata({ title, description, path, image, noIndex }: PageMeta): Metadata {
  const url = absoluteUrl(path, site.url)
  // Page-level openGraph replaces the inherited file-based image, so always set one.
  const images = [{ url: image ?? "/opengraph-image", width: 1200, height: 630, alt: `${title} | ${site.name}` }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url,
      title: `${title} | ${site.name}`,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: images.map((i) => i.url),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  }
}

const organizationId = `${site.url}/#organization`

/** LocalBusiness / Organization structured data for the whole site. */
export function organizationJsonLd() {
  const { address, contact } = site
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    "@id": organizationId,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    logo: absoluteUrl("/icon.svg", site.url),
    image: absoluteUrl("/opengraph-image", site.url),
    foundingDate: String(site.foundingYear),
    founder: { "@type": "Person", name: site.founder.name },
    telephone: `+${contact.phone}`,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: "Una",
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    ...(address.geo ? { geo: { "@type": "GeoCoordinates", ...address.geo } } : {}),
    areaServed: { "@type": "State", name: "Himachal Pradesh" },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.social.map((s) => s.href),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${contact.phone}`,
      email: contact.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": organizationId },
    inLanguage: "en-IN",
  }
}

export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href, site.url),
    })),
  }
}

export function offeringJsonLd(offering: Offering) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offering.name,
    description: offering.summary,
    serviceType: offering.name,
    url: absoluteUrl(`/products/${offering.slug}`, site.url),
    provider: { "@id": organizationId },
    areaServed: { "@type": "State", name: "Himachal Pradesh" },
    audience: { "@type": "Audience", audienceType: offering.audience },
  }
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
}
