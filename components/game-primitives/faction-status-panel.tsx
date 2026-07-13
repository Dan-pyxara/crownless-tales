import { Surface } from '@/components/shared/surface'
import { FactionBadge } from '@/components/game-primitives/faction-badge'
import { cn } from '@/lib/utils'
import type { Faction } from '@/types/game'
import { Users } from 'lucide-react'

interface FactionStatusPanelProps {
  factions: Faction[]
  controlFactionId?: string
  title?: string
  className?: string
}

export function FactionStatusPanel({
  factions,
  controlFactionId,
  title = 'Factions',
  className,
}: FactionStatusPanelProps) {
  return (
    <Surface className={className}>
      <header className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
        <Users className="size-4 text-primary" />
        <h3 className="font-serif text-sm font-semibold tracking-wide">{title}</h3>
      </header>
      <ul className="divide-y divide-border/50">
        {factions.map((faction) => (
          <li
            key={faction.id}
            className="flex items-center justify-between gap-3 px-4 py-2.5"
          >
            <FactionBadge faction={faction} />
            <div className="flex items-center gap-2">
              {faction.id === controlFactionId ? (
                <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-primary">
                  In Control
                </span>
              ) : null}
              <span
                className={cn(
                  'font-serif text-sm tabular-nums',
                  faction.standing > 0 && 'text-accent',
                  faction.standing < 0 && 'text-destructive',
                  faction.standing === 0 && 'text-muted-foreground',
                )}
              >
                {faction.standing > 0 ? `+${faction.standing}` : faction.standing}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Surface>
  )
}
