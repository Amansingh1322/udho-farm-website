import Image from "next/image"

import type { Photo as PhotoData } from "@/config/media"
import { cn } from "@/lib/utils"

type Props = {
  photo: PhotoData
  /** Tailwind aspect class, e.g. "aspect-[4/5]". The image covers this box. */
  aspect?: string
  sizes: string
  priority?: boolean
  caption?: boolean | string
  className?: string
  imageClassName?: string
  tone?: "dark" | "light"
}

/** A framed photograph with an optional caption, cropped to a fixed aspect so layouts never shift. */
export function Photo({ photo, aspect = "aspect-[4/3]", sizes, priority, caption, className, imageClassName, tone = "dark" }: Props) {
  const text = typeof caption === "string" ? caption : caption ? photo.caption : null
  return (
    <figure className={className}>
      <div className={cn("relative overflow-hidden rounded-xs bg-sand", aspect)}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          quality={80}
          className={cn("object-cover", imageClassName)}
        />
      </div>
      {text ? (
        <figcaption className={cn("mt-3 flex items-baseline gap-3 text-[0.8125rem]", tone === "dark" ? "text-ink-mute" : "text-ivory/65")}>
          <span aria-hidden className="h-px w-5 translate-y-[-0.2em] bg-gold" />
          {text}
        </figcaption>
      ) : null}
    </figure>
  )
}
