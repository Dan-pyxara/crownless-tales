import { cn } from '@/lib/utils'
import type { Faction } from '@/types/game'
import { Shield } from 'lucide-react'

interface FactionBadgeProps {
  faction: Faction
  className?: string
  showSigil?: boolean
}

const dispositionColor: Record<Faction['disposition'], string> = {
  ally: 'text-accent',
  hostile: 'text-destructive',
  rival: 'text-primary',
  neutral: 'text-muted-foreground',
}

const dispositionLabel: Record<Faction['disposition'], string> = {
  ally: 'Ally',
  hostile: 'Hostile',
  rival: 'Rival',
  neutral: 'Neutral',
}

export function FactionBadge({ faction, className, showSigil = false }: FactionBadgeProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'grid size-8 shrink-0 place-items-center rounded-md border border-border/70 bg-background/60',
          dispositionColor[faction.disposition],
        )}
      >
        <Shield className="size-4" strokeWidth={1.5} />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate font-serif text-sm text-foreground">{faction.name}</p>
        <p className={cn('text-[0.7rem] font-medium', dispositionColor[faction.disposition])}>
          {dispositionLabel[faction.disposition]}
          {showSigil ? <span className="text-muted-foreground"> · {faction.sigil}</span> : null}
        </p>
      </div>
    </div>
  )
}
