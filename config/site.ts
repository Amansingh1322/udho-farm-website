/**
 * Single source of truth for business information.
 *
 * Everything shown on the site about Udho Farm (contact details, address,
 * hours, social links, verified figures) is read from here. Values set to
 * `null` are not confirmed yet; components skip them rather than invent them.
 */

export const site = {
  name: "Udho Farm",
  legalName: "Udho Farm",
  tagline: "Nurturing Life. Delivering Quality.",
  description:
    "Udho Farm is a professionally managed contract broiler farm in Una, Himachal Pradesh, raising healthy, well-managed birds for leading Indian poultry companies, and offering training and consulting for new poultry farmers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.udhofarm.com").replace(/\/$/, ""),
  locale: "en_IN",
  foundingYear: 2022,
  founder: {
    name: "Ranbir Singh",
    role: "Founder",
  },

  contact: {
    /** E.164 without the leading "+", used for tel: and wa.me links. */
    phone: "918091122984",
    phoneDisplay: "+91 80911 22984",
    whatsapp: "918091122984",
    email: "udhofarms@gmail.com",
  },

  address: {
    street: "VPO Badehar",
    locality: "Tehsil & District Una",
    region: "Himachal Pradesh",
    regionCode: "HP",
    postalCode: "174306",
    country: "India",
    countryCode: "IN",
    /** Text used for the Google Maps embed and directions link. */
    mapQuery: "Badehar, Una, Himachal Pradesh 174306",
    /** Exact farm coordinates are not confirmed yet. Add them for precise map pins and local SEO. */
    geo: null as { latitude: number; longitude: number } | null,
  },

  hours: [
    { days: "Monday – Saturday", opens: "08:00", closes: "18:00", schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
    { days: "Sunday", opens: "09:00", closes: "16:00", schemaDays: ["Sunday"] },
  ],
  responseTime: "We usually reply within 24–48 hours.",
  visitNotice: "Farm visits are by appointment, booked at least 48 hours ahead, so that biosecurity protocols can be followed.",

  social: [
    { label: "Facebook", href: "https://www.facebook.com/udhofarm", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/udhofarm", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/udho-farm-816693367/", icon: "linkedin" },
    { label: "YouTube", href: "https://www.youtube.com/@udhofarm", icon: "youtube" },
  ],
} as const

export type SocialIcon = (typeof site.social)[number]["icon"]

/**
 * Business figures for the statistics band. Only entries with a confirmed
 * `value` are rendered; the rest are kept here so the owner can fill them in.
 */
export type Stat = {
  label: string
  value: number | null
  prefix?: string
  suffix?: string
  /** Shown under the figure; say where the number comes from. */
  note: string
}

export const stats: Stat[] = [
  { label: "Established", value: 2022, note: "Built from bare hillside in Una, Himachal Pradesh" },
  { label: "Grow-out cycle", value: 45, suffix: " days", note: "From day-old chick to market-ready broiler" },
  { label: "Years of founder experience", value: 30, suffix: "+", note: "Three decades in South Africa before founding the farm" },
  // Not yet confirmed. Fill in to display:
  { label: "Bird capacity per cycle", value: null, note: "Housing capacity" },
  { label: "Integration partners", value: null, note: "Poultry companies we grow for" },
  { label: "Farmers trained", value: null, note: "Workshop participants" },
]

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Farm", href: "/farm" },
  { label: "Our Products", href: "/products" },
  { label: "Quality & Standards", href: "/quality" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact Us", href: "/contact" },
] as const

export const footerNavigation = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Farm", href: "/farm" },
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Farm Gallery", href: "/gallery" },
    { label: "FAQ", href: "/faq" },
  ],
  standards: [
    { label: "Quality Assurance", href: "/quality" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Partnerships", href: "/partnerships" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const
