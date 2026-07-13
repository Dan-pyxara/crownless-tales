import { Surface } from '@/components/shared/surface'
import { StatBar } from '@/components/game-primitives/stat-bar'
import type { RegionStat, RegionStatKey } from '@/types/game'
import { Landmark } from 'lucide-react'

interface PoliticalStatsPanelProps {
  stats: RegionStat[]
  title?: string
  className?: string
}

const statTone: Record<RegionStatKey, 'gold' | 'swamp' | 'blood' | 'steel' | 'neutral'> = {
  power: 'gold',
  people: 'swamp',
  wealth: 'gold',
  order: 'steel',
  fear: 'blood',
}

export function PoliticalStatsPanel({
  stats,
  title = 'Political State',
  className,
}: PoliticalStatsPanelProps) {
  return (
    <Surface className={className}>
      <header className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
        <Landmark className="size-4 text-primary" />
        <h3 className="font-serif text-sm font-semibold tracking-wide">{title}</h3>
      </header>
      <div className="grid gap-4 p-4">
        {stats.map((stat) => (
          <StatBar
            key={stat.key}
            label={stat.label}
            value={stat.value}
            max={6}
            tone={statTone[stat.key]}
          />
        ))}
      </div>
    </Surface>
  )
}
