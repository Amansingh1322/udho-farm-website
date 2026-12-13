import Link from "next/link"
import type { ComponentPropsWithoutRef, ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

type Variant = "primary" | "secondary" | "gold" | "ghost-light" | "text"
type Size = "md" | "lg"

const base =
  "group/button inline-flex items-center justify-center gap-2.5 rounded-xs font-medium tracking-[0.01em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-quart disabled:pointer-events-none disabled:opacity-60"

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-forest-deep",
  secondary: "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  gold: "bg-gold text-forest-deep hover:bg-gold-soft",
  "ghost-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
  text: "px-0! py-0! text-forest underline decoration-forest/30 underline-offset-[6px] hover:decoration-forest",
}

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.9375rem]",
}

type CommonProps = {
  variant?: Variant
  size?: Size
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean
  icon?: ReactNode
  className?: string
  children: ReactNode
}

export function buttonClasses({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], variant === "text" ? "h-auto" : sizes[size], className)
}

function Content({ icon, arrow, children }: Pick<CommonProps, "icon" | "arrow" | "children">) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-quart group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
        />
      ) : null}
    </>
  )
}

type ButtonLinkProps = CommonProps & Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & { external?: boolean }

export function ButtonLink({ variant, size, arrow, icon, className, children, external, href, ...props }: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className })
  if (external || typeof href === "string" && /^(https?:|tel:|mailto:)/.test(href)) {
    const isWeb = typeof href === "string" && href.startsWith("http")
    return (
      <a
        href={String(href)}
        className={classes}
        {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(props as ComponentPropsWithoutRef<"a">)}
      >
        <Content icon={icon} arrow={arrow}>
          {children}
        </Content>
      </a>
    )
  }
  return (
    <Link href={href} className={classes} {...props}>
      <Content icon={icon} arrow={arrow}>
        {children}
      </Content>
    </Link>
  )
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">

export function Button({ variant, size, arrow, icon, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <Content icon={icon} arrow={arrow}>
        {children}
      </Content>
    </button>
  )
}
