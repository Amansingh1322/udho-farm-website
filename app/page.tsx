import type { Metadata } from "next"

import { AboutIntro } from "@/components/home/about-intro"
import { Hero } from "@/components/home/hero"
import { InfrastructurePreview } from "@/components/home/infrastructure-preview"
import { OfferingsShowcase } from "@/components/home/offerings-showcase"
import { PartnershipBand } from "@/components/home/partnership-band"
import { Strengths } from "@/components/home/strengths"
import { SustainabilityPreview } from "@/components/home/sustainability-preview"
import { ProcessTimeline } from "@/components/sections/process-timeline"
import { StatsBand } from "@/components/sections/stats-band"
import { site } from "@/config/site"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = {
  ...createMetadata({
    title: "Contract Broiler Farming in Una, Himachal Pradesh",
    description: site.description,
    path: "/",
  }),
  title: { absolute: `${site.name}: Contract Broiler Farming in Una, Himachal Pradesh` },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <StatsBand />
      <OfferingsShowcase />
      <Strengths />
      <ProcessTimeline />
      <InfrastructurePreview />
      <SustainabilityPreview />
      <PartnershipBand />
    </>
  )
}
