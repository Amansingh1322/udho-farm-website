"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react"

import type { Photo } from "@/config/media"
import { cn } from "@/lib/utils"

const layouts = [
  "md:col-span-8 aspect-[16/10]",
  "md:col-span-4 aspect-[4/5] md:aspect-auto",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-12 aspect-[16/9] md:aspect-[21/9]",
]

export function Gallery({ photos }: { photos: Photo[] }) {
  const categories = ["All", ...Array.from(new Set(photos.map((photo) => photo.category)))]
  const [filter, setFilter] = useState("All")
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const reduce = useReducedMotion()

  const visible = filter === "All" ? photos : photos.filter((photo) => photo.category === filter)
  const current = active === null ? null : visible[active]

  const open = (index: number) => {
    setActive(index)
    dialogRef.current?.showModal()
  }
  const close = useCallback(() => dialogRef.current?.close(), [])
  const step = useCallback(
    (delta: number) => setActive((index) => (index === null ? index : (index + delta + visible.length) % visible.length)),
    [visible.length],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1)
      if (event.key === "ArrowLeft") step(-1)
    }
    const onClose = () => setActive(null)
    dialog.addEventListener("keydown", onKey)
    dialog.addEventListener("close", onClose)
    return () => {
      dialog.removeEventListener("keydown", onKey)
      dialog.removeEventListener("close", onClose)
    }
  }, [step])

  return (
    <>
      <div role="group" aria-label="Filter photographs" className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={cn(
              "h-10 rounded-xs border px-4 text-[0.875rem] transition-colors",
              filter === category ? "border-forest bg-forest text-ivory" : "border-line text-ink-soft hover:border-forest hover:text-forest",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-12 md:gap-6">
        {visible.map((photo, index) => (
          <li key={photo.alt} className={cn(filter === "All" ? layouts[index % layouts.length] : "md:col-span-6 aspect-[4/3]", "relative")}>
            <button
              type="button"
              onClick={() => open(index)}
              className="group relative block size-full overflow-hidden rounded-xs bg-sand text-left"
              aria-label={`Open photograph: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                quality={80}
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(transparent,rgb(14_38_23/0.75))] p-5 pt-16 text-ivory opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                <span className="text-[0.875rem]">{photo.caption}</span>
                <span className="eyebrow text-[0.625rem] text-gold-soft">{photo.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Photograph viewer"
        className="m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-forest-deep/95"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div className="flex size-full flex-col p-4 text-ivory md:p-8" data-surface="dark">
          <div className="flex items-center justify-between">
            <p className="tabular text-[0.875rem] text-ivory/70" aria-live="polite">
              {active !== null ? `${active + 1} / ${visible.length}` : ""}
            </p>
            <button type="button" onClick={close} className="inline-flex size-11 items-center justify-center rounded-xs hover:bg-ivory/10" aria-label="Close viewer">
              <X aria-hidden className="size-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center py-4">
            <LazyMotion features={domAnimation} strict>
              <AnimatePresence mode="wait" initial={false}>
                {current ? (
                  <m.figure
                    key={current.alt}
                    initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                    className="relative flex size-full flex-col items-center justify-center"
                  >
                    <div className="relative size-full">
                      <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={80} className="object-contain" />
                    </div>
                    <figcaption className="mt-4 text-center text-[0.9375rem] text-ivory/80">{current.caption}</figcaption>
                  </m.figure>
                ) : null}
              </AnimatePresence>
            </LazyMotion>
            <button type="button" onClick={() => step(-1)} className="absolute left-0 inline-flex size-12 items-center justify-center rounded-xs bg-forest-deep/60 hover:bg-ivory/15" aria-label="Previous photograph">
              <ChevronLeft aria-hidden className="size-6" />
            </button>
            <button type="button" onClick={() => step(1)} className="absolute right-0 inline-flex size-12 items-center justify-center rounded-xs bg-forest-deep/60 hover:bg-ivory/15" aria-label="Next photograph">
              <ChevronRight aria-hidden className="size-6" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
