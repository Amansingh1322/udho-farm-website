import type { Metadata } from "next"

import { CtaBand } from "@/components/sections/cta-band"
import { PageIntro } from "@/components/sections/page-intro"
import { galleryPhotos } from "@/config/media"
import { Gallery } from "@/features/gallery/gallery"
import { createMetadata } from "@/lib/seo"

export const metadata: Metadata = createMetadata({
  title: "Farm Gallery",
  description: "Photographs from Udho Farm in Badehar, Una: our flock, poultry housing and farm grounds.",
  path: "/gallery",
})

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Farm Gallery", href: "/gallery" }]}
        eyebrow="Farm gallery"
        title="The farm, as it really is."
        lede="Unstaged photographs from around Udho Farm: the flock, the housing and the grounds."
      />
      <section className="pb-24" aria-label="Photographs">
        <div className="container-page">
          <Gallery photos={galleryPhotos} />
        </div>
      </section>
      <CtaBand
        title="Prefer to see it in person?"
        body="Visits are welcome by appointment, booked at least 48 hours ahead."
        primary={{ label: "Request a visit", href: "/products/farm-visits#enquire" }}
        whatsappMessage="Hello Udho Farm, I'd like to arrange a farm visit."
      />
    </>
  )
}
