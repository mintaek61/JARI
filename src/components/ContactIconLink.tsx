import type { ComponentType, SVGProps } from "react"
import { cn } from "@/lib/utils"

type ContactIconLinkProps = {
  href: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

export function ContactIconLink({ href, label, icon: Icon }: ContactIconLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-colors hover:border-border/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Icon />
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 top-[calc(100%+0.625rem)] z-10 -translate-x-1/2",
          "whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-md",
          "opacity-0 scale-95 transition-all duration-200",
          "group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100"
        )}
      >
        {label}
        <span
          className="absolute bottom-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-b-border"
          aria-hidden
        />
        <span
          className="absolute bottom-full left-1/2 -mb-px -translate-x-1/2 border-[5px] border-transparent border-b-popover"
          aria-hidden
        />
      </span>
    </a>
  )
}
