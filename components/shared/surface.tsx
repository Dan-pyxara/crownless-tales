import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SurfaceProps {
  children: ReactNode
  className?: string
  /** Visual treatment. */
  variant?: 'panel' | 'parchment' | 'inset'
  as?: 'div' | 'section' | 'article' | 'aside'
}

/**
 * Base panel surface used across Play and Studio. Provides the dark
 * charcoal panel look plus a parchment variant for narrative cards.
 */
export function Surface({
  children,
  className,
  variant = 'panel',
  as: Tag = 'div',
}: SurfaceProps) {
  return (
    <Tag
      className={cn(
        'rounded-lg border',
        variant === 'panel' && 'border-border/70 bg-card text-card-foreground',
        variant === 'inset' && 'border-border/50 bg-background/60',
        variant === 'parchment' &&
          'parchment-surface border-[oklch(0.7_0.05_70)] text-parchment-foreground shadow-[0_2px_20px_oklch(0_0_0/0.35)]',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
