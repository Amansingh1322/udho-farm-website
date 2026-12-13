import type { StaticImageData } from "next/image"

import broilerHouseInterior from "@/public/images/gallery/farm-interior.jpg"
import flockCloseup from "@/public/images/gallery/chickens-closeup.jpg"
import poultryHousePanorama from "@/public/images/gallery/farm-aerial.jpg"
import farmOffice from "@/public/images/gallery/farm-buildings.jpg"
import farmEntrance from "@/public/images/gallery/farm-entrance.jpg"
import roofAtDusk from "@/public/images/gallery/farm-rooftop.jpg"
import founderPortrait from "@/public/images/founder-photo.png"

export type Photo = {
  src: StaticImageData
  alt: string
  caption: string
  category: "Flock" | "Housing" | "Grounds"
}

/**
 * Photographs taken at Udho Farm. Captions describe only what is visible in
 * each frame. To add a photo, put it in /public/images/gallery and register it here.
 */
export const photos = {
  broilerHouseInterior: {
    src: broilerHouseInterior,
    alt: "Young broiler chicks moving between rows of red and white tube feeders on deep litter inside the Udho Farm poultry house",
    caption: "Chicks settling in among the tube feeders",
    category: "Flock",
  },
  flockCloseup: {
    src: flockCloseup,
    alt: "Close view of a dense, healthy flock of young white broilers on litter, with a feeder pan behind them",
    caption: "A growing flock on clean litter",
    category: "Flock",
  },
  poultryHousePanorama: {
    src: poultryHousePanorama,
    alt: "Panoramic view of the long brick poultry house with corrugated roofing, set below wooded hills at Badehar, Una",
    caption: "The main poultry house, built into the hillside",
    category: "Housing",
  },
  roofAtDusk: {
    src: roofAtDusk,
    alt: "Corrugated roof of the poultry house at sunset, with the terraced hillside and site works in the background",
    caption: "Roofline at dusk, with the land still being shaped",
    category: "Housing",
  },
  farmEntrance: {
    src: farmEntrance,
    alt: "Fenced and gated entrance to the farm compound, with a red brick building, potted plants and a garden",
    caption: "The fenced compound and main gate",
    category: "Grounds",
  },
  farmOffice: {
    src: farmOffice,
    alt: "Red brick farm building with white window frames and hanging planters, behind the perimeter fence",
    caption: "Farm building inside the compound",
    category: "Grounds",
  },
} satisfies Record<string, Photo>

export const galleryPhotos: Photo[] = [
  photos.broilerHouseInterior,
  photos.poultryHousePanorama,
  photos.flockCloseup,
  photos.farmEntrance,
  photos.roofAtDusk,
  photos.farmOffice,
]

export const portraits = {
  founder: {
    src: founderPortrait,
    alt: "Portrait of Ranbir Singh, founder of Udho Farm",
  },
}
