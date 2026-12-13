import { Phone } from "lucide-react"

import { SocialIcon } from "@/components/icons/social"
import { ButtonLink } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { site } from "@/config/site"
import { telUrl, whatsappUrl } from "@/lib/contact-links"

type Props = {
  title: string
  body: string
  primary?: { label: string; href: string }
  whatsappMessage?: string
}

/** Closing call to action used at the end of inner pages. */
export function CtaBand({
  title,
  body,
  primary = { label: "Send an enquiry", href: "/contact" },
  whatsappMessage = "Hello Udho Farm, I have an enquiry.",
}: Props) {
  return (
    <section className="section-y bg-sand">
      <Reveal className="container-page grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-headline">{title}</h2>
          <p className="mt-6 max-w-xl text-lede text-ink-soft">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
          <ButtonLink href={primary.href} size="lg" arrow>
            {primary.label}
          </ButtonLink>
          <ButtonLink href={whatsappUrl(whatsappMessage)} variant="secondary" size="lg" icon={<SocialIcon name="whatsapp" className="size-4" />}>
            WhatsApp
          </ButtonLink>
          <ButtonLink href={telUrl()} variant="text" icon={<Phone aria-hidden className="size-4" />} className="sm:ml-2 sm:self-center">
            {site.contact.phoneDisplay}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
