import { photos, type Photo } from "@/config/media"

/**
 * Product and service catalogue.
 *
 * Udho Farm is a contract broiler grower: birds are raised for integrator
 * companies rather than sold retail. The catalogue therefore lists what the
 * farm actually offers. Add an entry here and it appears on /products, gets
 * its own detail page, joins the sitemap, and becomes an enquiry option.
 */

export type OfferingStatus = "available" | "coming-soon"

export type Offering = {
  slug: string
  name: string
  /** One line for cards and metadata. */
  summary: string
  /** Who this is for. */
  audience: string
  status: OfferingStatus
  photo: Photo | null
  intro: string
  highlights: { title: string; body: string }[]
  /** Factual details shown as a definition list. */
  facts: { label: string; value: string }[]
  /** Optional ordered steps for how it works. */
  steps?: string[]
  enquiryLabel: string
  /** Prefilled WhatsApp text. */
  whatsappMessage: string
}

export const offerings: Offering[] = [
  {
    slug: "contract-broiler-farming",
    name: "Contract Broiler Farming",
    summary:
      "Professionally managed broiler grow-out for integrator companies, from day-old chick to market-ready bird.",
    audience: "Poultry integrators and processing companies",
    status: "available",
    photo: photos.broilerHouseInterior,
    intro:
      "Udho Farm raises broilers under contract for established Indian poultry companies. Our partner supplies the day-old chicks, feed, veterinary support and technical specifications. We provide the housing, the people and the daily discipline that turn a placement into a uniform, healthy flock, ready in about 45 days.",
    highlights: [
      {
        title: "Scientific guidance",
        body: "Brooding, feeding and lighting follow the integrator's research-backed programme, applied consistently by a trained team.",
      },
      {
        title: "Hygiene first",
        body: "Clean litter, sanitised equipment and controlled access between cycles protect bird health and performance.",
      },
      {
        title: "Efficient management",
        body: "Detailed daily health and performance records keep every flock on track against targets.",
      },
    ],
    facts: [
      { label: "Model", value: "Contract (integration) farming" },
      { label: "Bird type", value: "Commercial broilers" },
      { label: "Cycle", value: "About 45 days, day-old to market-ready" },
      { label: "Supplied by partner", value: "Chicks, feed, veterinary support, technical guidance" },
      { label: "Supplied by Udho Farm", value: "Housing, equipment, labour, daily care and records" },
    ],
    steps: [
      "Shed cleaned, disinfected and rested; fresh litter laid",
      "Day-old chicks placed and brooded under close supervision",
      "Daily feeding, water, ventilation and health checks",
      "Weight and performance tracked against partner targets",
      "Birds handed over to the partner at market weight",
    ],
    enquiryLabel: "Discuss a grow-out partnership",
    whatsappMessage: "Hello Udho Farm, I represent a poultry company and would like to discuss contract broiler farming.",
  },
  {
    slug: "training-programmes",
    name: "Poultry Training Programmes",
    summary:
      "Hands-on one-day and weekend workshops for new poultry farmers, agriculture students and enthusiasts.",
    audience: "New farmers, agriculture students and poultry hobbyists",
    status: "available",
    photo: photos.flockCloseup,
    intro:
      "Our workshops pass on what we practise every day. Sessions are practical and run on a working farm, so participants see brooding, feeding and biosecurity as they really happen, not only on a slide.",
    highlights: [
      { title: "Chick care and brooding", body: "Preparing the shed, temperature management and the critical first two weeks." },
      { title: "Disease prevention", body: "Biosecurity routines, vaccination awareness and early signs of trouble." },
      { title: "Feed and nutrition", body: "Feeding programmes, water management and reading feed conversion." },
      { title: "Profit planning", body: "Costs, cycle economics and what to expect from contract farming." },
    ],
    facts: [
      { label: "Format", value: "One-day or weekend workshops" },
      { label: "Style", value: "Hands-on, on a working farm" },
      { label: "Certificate", value: "Included on completion" },
      { label: "Fee", value: "Affordable, fee-based. Ask for current dates and pricing" },
    ],
    enquiryLabel: "Ask about upcoming workshops",
    whatsappMessage: "Hello Udho Farm, I'm interested in your poultry training programme. Could you share upcoming dates and fees?",
  },
  {
    slug: "poultry-consulting",
    name: "Poultry Consulting",
    summary:
      "Tailored guidance for aspiring poultry entrepreneurs and existing farmers looking to set up or improve their operation.",
    audience: "Aspiring poultry entrepreneurs and existing farms",
    status: "available",
    photo: photos.poultryHousePanorama,
    intro:
      "We built Udho Farm on a rugged hillside with no electricity, water or flat land. That experience of planning, building and running a farm from nothing is what we bring to your project.",
    highlights: [
      { title: "Farm site selection", body: "Assessing land, access, water and power before you commit." },
      { title: "Scientific layout planning", body: "Shed orientation, spacing and flow designed for bird welfare and biosecurity." },
      { title: "Breed selection and sourcing", body: "Choosing the right birds and reliable sources for your goals." },
    ],
    facts: [
      { label: "Engagement", value: "Monthly consultancy or one-time sessions" },
      { label: "Monthly fee", value: "₹1,000 – ₹5,000, depending on scope" },
    ],
    enquiryLabel: "Book a consultation",
    whatsappMessage: "Hello Udho Farm, I'd like to book a poultry consulting session for my farm project.",
  },
  {
    slug: "farm-visits",
    name: "Educational Farm Visits",
    summary:
      "Guided visits for students, aspiring farmers and industry professionals, arranged in advance to protect biosecurity.",
    audience: "Students, aspiring farmers, industry professionals",
    status: "available",
    photo: photos.farmEntrance,
    intro:
      "We welcome people who want to see how a professionally run poultry farm operates. Because bird health comes first, every visit is planned ahead and follows our biosecurity protocol.",
    highlights: [
      { title: "Planned in advance", body: "Book at least 48 hours ahead so we can schedule around flock activity." },
      { title: "Biosecurity protocol", body: "Visitors wear protective clothing and follow disinfection steps; some areas may be restricted." },
      { title: "Learn on the ground", body: "See housing, feeding and daily management first-hand, and ask questions." },
    ],
    facts: [
      { label: "Notice", value: "At least 48 hours" },
      { label: "Suitable for", value: "Student groups, farmers, professionals" },
      { label: "Requirements", value: "Protective clothing and disinfection on arrival" },
    ],
    enquiryLabel: "Request a visit",
    whatsappMessage: "Hello Udho Farm, I'd like to arrange a farm visit. Please let me know available dates.",
  },
  {
    slug: "poultry-feed",
    name: "Udho Farm Poultry Feed",
    summary:
      "Our own nutritionally balanced poultry feed, now in development. Register your interest to hear first.",
    audience: "Poultry farmers and feed distributors in the region",
    status: "coming-soon",
    photo: null,
    intro:
      "We are planning an on-site feed production unit to make high-quality, cost-effective, nutritionally balanced feed available directly from Udho Farm. We'll share formulations, pack sizes and a launch date once the unit meets our standards.",
    highlights: [
      { title: "Quality control at source", body: "Producing feed ourselves gives tighter control over ingredients and consistency." },
      { title: "Cost-effective for local farms", body: "Shorter supply chains for farmers across the region." },
    ],
    facts: [
      { label: "Status", value: "In planning and development" },
      { label: "Launch date", value: "To be announced" },
    ],
    enquiryLabel: "Register interest",
    whatsappMessage: "Hello Udho Farm, please keep me informed about the launch of Udho Farm poultry feed.",
  },
]

export function getOffering(slug: string): Offering | undefined {
  return offerings.find((offering) => offering.slug === slug)
}
