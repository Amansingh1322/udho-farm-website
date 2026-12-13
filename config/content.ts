/**
 * Editorial content shared across pages.
 *
 * Every practice described here comes from Udho Farm's own published copy
 * (previous website: About, What We Do and FAQ pages). Nothing is added
 * beyond what the business has stated. Review it with the farm team
 * whenever operations change.
 */

export const story = {
  origin: [
    "Udho Farm was founded in 2022 with a clear mission: to build something meaningful from the ground up, whatever the obstacles.",
    "When we started there was nothing here. No electricity. No water. No flat land. Just a rugged hillside in Badehar, Una, and a determination to prove that a rural farm could be run to the highest professional standard.",
    "We shaped the land, brought in essential resources and laid the foundations of what has become a model poultry farm in Himachal Pradesh. Today we partner with leading Indian poultry companies to raise healthy, well-managed birds in a clean, professional environment.",
  ],
  founderMessage: [
    "After a rewarding career of three decades in South Africa, I chose to come home with one goal: to build something impactful and future-forward in my own village. That vision became Udho Farm.",
    "Here we are not just raising poultry. We are raising standards. Our aim is a farm that sets an example for the industry: clean, professionally maintained and run with modern tools and techniques.",
    "I take pride in the fact that Udho Farm provides employment to people from nearby villages, offering both livelihood and training. We are committed to showing that rural ventures can match global standards when they are built with heart, vision and discipline.",
  ],
  founderQuote:
    "Let this farm become a benchmark, the kind people visit and say, ‘We’ve never seen a farm run like this before.’",
  values: [
    { title: "Clean, modern practice", body: "Professional hygiene, modern equipment and scientific care in every cycle." },
    { title: "Trusted partnerships", body: "Contract farming with established industry partners, built on consistency and transparency." },
    { title: "Professional management", body: "Clear routines, daily records and accountable people at every stage." },
    { title: "Rural ambition", body: "A vision to make farming a respected and aspirational career in rural India." },
  ],
  milestones: [
    { year: "2022", title: "Groundbreaking", body: "Work begins on bare hillside: land shaped, power and water brought to site." },
    { year: "Then", title: "Contract farming", body: "Poultry housing completed and contract broiler farming under way with industry partners." },
    { year: "Today", title: "Sharing knowledge", body: "Training workshops, consulting and educational visits for the next generation of farmers." },
    { year: "Next", title: "Feed production", body: "An on-site poultry feed unit is in planning." },
  ],
}

export const strengths = [
  {
    title: "Strict hygiene and biosecurity",
    body: "Controlled access, regular sanitisation and strict hygiene protocols keep disease out and flocks healthy.",
  },
  {
    title: "Veterinary partnership",
    body: "We work closely with veterinary specialists for preventive care and prompt treatment when it is needed.",
  },
  {
    title: "Daily health monitoring",
    body: "The team checks every flock daily and keeps detailed health and performance records.",
  },
  {
    title: "Well-ventilated, spacious housing",
    body: "Birds are housed in spacious, well-ventilated sheds with attention to temperature and natural light.",
  },
  {
    title: "Scientific nutrition",
    body: "Scientifically formulated feed and clean drinking water, delivered on the partner's programme.",
  },
  {
    title: "Experienced, local team",
    body: "Professional management and a trained team drawn from the surrounding villages.",
  },
]

export const process = [
  {
    title: "Responsible sourcing",
    body: "Day-old chicks arrive from our integration partner's hatcheries into a cleaned, disinfected and pre-warmed shed.",
  },
  {
    title: "Care and nutrition",
    body: "Scientifically formulated feed and clean water, with brooding and lighting managed to the partner's programme.",
  },
  {
    title: "Health monitoring",
    body: "Daily health checks, detailed records and veterinary support for preventive care and prompt treatment.",
  },
  {
    title: "Quality inspection",
    body: "Growth, uniformity and flock health are tracked against targets throughout the roughly 45-day cycle.",
  },
  {
    title: "Safe handling",
    body: "Birds are handled calmly and hygienically at hand-over, under the partner's procedures.",
  },
  {
    title: "Distribution",
    body: "Market-ready birds are collected by our partner for processing and onward supply.",
  },
]

/**
 * Infrastructure areas. `photo` keys refer to config/media.ts; areas
 * without a photograph are described in text only until images are available.
 */
export const infrastructure = [
  {
    title: "Poultry housing",
    body: "A long brick poultry house with corrugated roofing, built into the terraced hillside and designed for spacious, controlled conditions.",
    photo: "poultryHousePanorama",
  },
  {
    title: "Feeding systems",
    body: "Rows of tube feeders on deep litter give every bird easy access to feed throughout the shed.",
    photo: "broilerHouseInterior",
  },
  {
    title: "Ventilation",
    body: "Housing is laid out for good airflow, with attention to temperature and natural light for bird comfort.",
    photo: "roofAtDusk",
  },
  {
    title: "Biosecurity",
    body: "A fenced, gated compound with controlled access, sanitisation routines and visitor protocols.",
    photo: "farmEntrance",
  },
  {
    title: "Water",
    body: "Clean drinking water for the flock, with rainwater harvesting and efficient watering systems.",
    photo: null,
  },
  {
    title: "Farm operations",
    body: "On-site buildings for the farm team, records and day-to-day management.",
    photo: "farmOffice",
  },
] as const

export const sustainability = [
  {
    title: "Water conservation",
    body: "Rainwater harvesting and efficient watering systems reduce the farm's draw on local water.",
  },
  {
    title: "Waste into value",
    body: "Poultry litter is turned into organic fertiliser for local agriculture instead of becoming waste.",
  },
  {
    title: "Energy efficiency",
    body: "Energy-efficient lighting and ventilation, with renewable options such as solar under evaluation.",
  },
  {
    title: "Animal health and welfare",
    body: "Spacious, well-ventilated housing, daily checks and veterinary care, so birds can grow in a low-stress environment.",
  },
  {
    title: "Responsible nutrition",
    body: "Scientifically formulated feed and clean water matched to each stage of growth.",
  },
  {
    title: "Local sourcing and community",
    body: "We source locally where possible and create jobs and training for people from nearby villages.",
  },
]

export const partnerAudiences = [
  {
    title: "Poultry integrators",
    body: "A disciplined, hygienic grow-out partner for your broiler placements in Himachal Pradesh.",
    href: "/products/contract-broiler-farming",
  },
  {
    title: "Aspiring poultry entrepreneurs",
    body: "Consulting on site selection, layout and breed sourcing, from people who have built a farm from nothing.",
    href: "/products/poultry-consulting",
  },
  {
    title: "Agricultural colleges and institutions",
    body: "Hands-on workshops and educational visits for students and trainees.",
    href: "/products/training-programmes",
  },
  {
    title: "Feed distributors and farmers",
    body: "Register interest in Udho Farm poultry feed ahead of launch.",
    href: "/products/poultry-feed",
  },
]

export const faqs = [
  {
    question: "What is contract poultry farming?",
    answer:
      "It is a partnership in which an established poultry company (the integrator) supplies day-old chicks, feed, veterinary support and technical guidance, while the farm provides the housing, labour and daily care. At the end of the cycle, about 45 days for broilers, the company collects the birds at a pre-agreed rate. It reduces market risk for the farm and gives the integrator consistent, professionally raised birds.",
  },
  {
    question: "What does Udho Farm specialise in?",
    answer:
      "Broiler production under contract with leading Indian poultry companies, raising healthy birds from day-old chicks to market-ready weight. We also run training workshops, offer consulting, and host educational farm visits.",
  },
  {
    question: "Do you sell eggs or chicken directly to the public?",
    answer:
      "No. Our birds are raised under contract and collected by our integration partners, so we do not sell retail. If you are a poultry company looking for a grow-out partner, please get in touch.",
  },
  {
    question: "How do you look after bird health and welfare?",
    answer:
      "Through strict biosecurity (controlled access, sanitisation and hygiene protocols), spacious and well-ventilated housing, scientifically formulated feed and clean water, daily health checks with detailed records, and close work with veterinary specialists.",
  },
  {
    question: "Can I visit the farm?",
    answer:
      "Yes, by appointment. Please book at least 48 hours ahead. Visitors wear protective clothing, follow disinfection procedures and may have restricted access to some areas to protect the flock.",
  },
  {
    question: "What do the training workshops cover?",
    answer:
      "One-day and weekend workshops cover chick care and brooding, disease prevention, feed and nutrition management, and profit planning. Sessions are hands-on, fee-based and include a certificate.",
  },
  {
    question: "How much does consulting cost?",
    answer:
      "Monthly consultancy ranges from ₹1,000 to ₹5,000 depending on scope. One-time sessions for a specific challenge are also available.",
  },
  {
    question: "When will Udho Farm feed be available?",
    answer:
      "The feed unit is in planning. We'll announce a launch date once it meets our standards. Register your interest on the poultry feed page and we'll let you know first.",
  },
]
