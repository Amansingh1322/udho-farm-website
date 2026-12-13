import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/** tailwind-merge must know the custom type scale, or it treats `text-headline` as a colour and drops it. */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "headline", "title", "lede", "eyebrow"] }],
      rounded: [{ rounded: ["xs"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function absoluteUrl(path = "/", base: string) {
  return new URL(path, base.endsWith("/") ? base : `${base}/`).toString()
}
