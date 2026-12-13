"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, Phone, X } from "lucide-react"

import { Logo } from "@/components/layout/logo"
import { SocialIcon } from "@/components/icons/social"
import { ButtonLink } from "@/components/ui/button"
import { navigation, site } from "@/config/site"
import { telUrl, whatsappUrl } from "@/lib/contact-links"
import { cn } from "@/lib/utils"

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Mobile menu: lock scroll, close on Escape, keep focus inside the panel.
  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    const toggle = toggleRef.current
    document.body.style.overflow = "hidden"
    panel?.querySelector<HTMLElement>("a, button")?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        return
      }
      if (event.key !== "Tab" || !panel) return
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", onKeyDown)
      toggle?.focus()
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar */}
      <div className="hidden bg-forest-deep text-ivory/75 md:block" data-surface="dark">
        <div className="container-page flex h-9 items-center justify-end text-[0.8125rem] lg:justify-between">
          <p className="hidden lg:block">
            Contract broiler farming · Training · Consulting — {site.address.street}, Una, {site.address.region}
          </p>
          <div className="flex items-center gap-6">
            <a href={telUrl()} className="inline-flex items-center gap-2 hover:text-ivory">
              <Phone aria-hidden className="size-3.5" />
              {site.contact.phoneDisplay}
            </a>
            <a href={whatsappUrl("Hello Udho Farm, I have an enquiry.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ivory">
              <SocialIcon name="whatsapp" className="size-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b bg-ivory/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 supports-[backdrop-filter]:bg-ivory/85",
          scrolled ? "border-line shadow-[0_1px_0_rgb(32_40_32/0.04),0_8px_24px_-12px_rgb(32_40_32/0.12)]" : "border-transparent",
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navigation.slice(1).map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[0.875rem] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300",
                        active ? "text-forest after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-forest hover:after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink href="/partnerships#enquiry" className="hidden sm:inline-flex">
              Become a Partner
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-xs text-forest hover:bg-sand xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-forest text-ivory md:top-[calc(4.5rem+2.25rem)] xl:hidden"
        data-surface="dark"
      >
        <div className="container-page flex min-h-full flex-col py-8">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line-dark border-y border-line-dark">
              {[...navigation, { label: "Partnerships", href: "/partnerships" }, { label: "Farm Gallery", href: "/gallery" }].map((item, index) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline gap-4 py-4 font-display text-2xl text-ivory transition-colors hover:text-gold-soft"
                    >
                      <span className="tabular font-sans text-xs text-gold">{String(index + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
            <ButtonLink href="/partnerships#enquiry" variant="gold" size="lg">
              Become a Partner
            </ButtonLink>
            <ButtonLink href={telUrl()} variant="ghost-light" size="lg" icon={<Phone aria-hidden className="size-4" />}>
              Call {site.contact.phoneDisplay}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  )
}
