"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BrandMark } from "@/components/shared/brand-mark"

const links = [
  { href: "/play", label: "Realm Map", group: "play" },
  { href: "/play/tale", label: "Active Tale", group: "play" },
  { href: "/play/chronicle", label: "Chronicle", group: "play" },
  { href: "/studio", label: "Studio", group: "studio" },
  { href: "/studio/validation", label: "Validation", group: "studio" },
]

export function AppNav() {
  const pathname = usePathname()
  const activeGroup = pathname.startsWith("/studio") ? "studio" : "play"

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="shrink-0">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href
            const dimmed = link.group !== activeGroup
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium tracking-wide transition-colors",
                  active
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                  dimmed && !active && "opacity-55",
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/play"
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
              activeGroup === "play"
                ? "border-primary/60 bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            Play
          </Link>
          <Link
            href="/studio"
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
              activeGroup === "studio"
                ? "border-primary/60 bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            Studio
          </Link>
        </div>
      </div>
    </header>
  )
}
