"use client"

import { useEffect } from "react"

import { Button, ButtonLink } from "@/components/ui/button"
import { Eyebrow } from "@/components/ui/eyebrow"

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="section-y">
      <div className="container-page max-w-3xl">
        <Eyebrow>Something went wrong</Eyebrow>
        <h1 className="mt-6 text-headline">We couldn&apos;t load this page.</h1>
        <p className="mt-6 text-lede text-ink-soft">Please try again. If the problem continues, call or WhatsApp us.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <ButtonLink href="/" variant="secondary" size="lg">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
