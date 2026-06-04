"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/posts", label: "posts" },
  { href: "/projects", label: "projects" },
  { href: "/guestbook", label: "guestbook" },
]

export function Header() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  return (
    <header className="flex items-center justify-between">
      <Link
        href="/"
        aria-label="홈으로 이동"
        className="relative inline-block text-lg font-bold tracking-tight text-foreground after:absolute after:left-0 after:top-full after:mt-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-muted-foreground/50 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100"
      >
        mintaek.dev
      </Link>
      
      <nav className="flex items-center gap-6">
        <ul className="flex items-center gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "text-sm transition-colors hover:text-foreground",
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "text-foreground font-medium underline underline-offset-4"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        
        <button
          type="button"
          className="relative h-8 w-8 rounded-full border border-transparent inline-flex items-center justify-center text-muted-foreground transition-colors hover:border-border/70 hover:text-foreground"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </button>
      </nav>
    </header>
  )
}
