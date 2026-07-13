import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type Tone = 'gold' | 'swamp' | 'blood' | 'steel' | 'muted' | 'outline'

interface StatusBadgeProps {
  children: ReactNode
  tone?: Tone
  className?: string
  icon?: ReactNode
}

const toneClass: Record<Tone, string> = {
  gold: 'border-primary/40 bg-primary/10 text-primary',
  swamp: 'border-accent/40 bg-accent/15 text-accent-foreground',
  blood: 'border-destructive/40 bg-destructive/10 text-destructive',
  steel: 'border-chart-3/40 bg-chart-3/10 text-chart-3',
  muted: 'border-border bg-muted/60 text-muted-foreground',
  outline: 'border-border bg-transparent text-foreground',
}

export function StatusBadge({ children, tone = 'muted', className, icon }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.7rem] font-medium tracking-wide',
        toneClass[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  )
}
