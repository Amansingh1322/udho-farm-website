import { site } from "@/config/site"

/** wa.me link with an optional prefilled message. */
export function whatsappUrl(message?: string, number: string = site.contact.whatsapp) {
  const digits = number.replace(/\D/g, "")
  const query = message ? `?text=${encodeURIComponent(message)}` : ""
  return `https://wa.me/${digits}${query}`
}

export function telUrl(number: string = site.contact.phone) {
  return `tel:+${number.replace(/\D/g, "")}`
}

export function mailtoUrl(options: { subject?: string; body?: string } = {}, email: string = site.contact.email) {
  const params = new URLSearchParams()
  if (options.subject) params.set("subject", options.subject)
  if (options.body) params.set("body", options.body)
  const query = params.toString().replace(/\+/g, "%20")
  return `mailto:${email}${query ? `?${query}` : ""}`
}

export function mapsEmbedUrl(query: string = site.address.mapQuery) {
  const geo = site.address.geo
  const q = geo ? `${geo.latitude},${geo.longitude}` : query
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed`
}

export function mapsDirectionsUrl(query: string = site.address.mapQuery) {
  const geo = site.address.geo
  const destination = geo ? `${geo.latitude},${geo.longitude}` : query
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}

export function addressLines() {
  const { street, locality, region, postalCode } = site.address
  return [`${site.name}, ${street}`, locality, `${region} ${postalCode}`]
}

export function formatAddress() {
  return addressLines().join(", ")
}
