'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandMark } from '@/components/shared/brand-mark'
import { cn } from '@/lib/utils'
import { BookOpen, Compass, GitBranch, Map, PenTool, ShieldCheck, User } from 'lucide-react'

const modes = [
  { href: '/play', label: 'Play', icon: Compass, match: '/play' },
  { href: '/studio', label: 'Studio', icon: PenTool, match: '/studio' },
]

const playLinks = [
  { href: '/play/path', label: 'Path', icon: User },
  { href: '/play/season/blackfen', label: 'Map', icon: Map },
  { href: '/play/traveler', label: 'Profile', icon: User },
  { href: '/play/chronicle', label: 'Chronicle', icon: BookOpen },
]

const studioLinks = [
  { href: '/studio/tree', label: 'Structure', icon: GitBranch },
  { href: '/studio/tales/the-breathing-mine', label: 'Tale Editor', icon: PenTool },
  { href: '/studio/validation', label: 'Validation', icon: ShieldCheck },
  { href: '/studio/preview/the-breathing-mine', label: 'Preview', icon: Compass },
]

export function AppHeader() {
  const pathname = usePathname()
  const activeLinks = pathname.startsWith('/studio') ? studioLinks : playLinks

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Link href="/" className="transition-opacity hover:opacity-80">
          <BrandMark size="sm" subtitle="Crownless Lands" />
        </Link>

        <nav className="flex items-center gap-1 rounded-lg border border-border/60 bg-card/60 p-1">
          {modes.map((mode) => {
            const active = pathname === mode.href || pathname.startsWith(`${mode.match}/`)
            const Icon = mode.icon
            return (
              <Link
                key={mode.href}
                href={mode.href}
                className={cn(
                  'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="size-4" />
                <span>{mode.label}</span>
              </Link>
            )
          })}
        </nav>
        <nav className="order-last flex w-full gap-1 overflow-x-auto md:order-none md:w-auto">
          {activeLinks.map((link) => {
            const active = pathname === link.href
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                  active ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="size-3.5" />
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
