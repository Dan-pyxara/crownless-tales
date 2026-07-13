import { Surface } from '@/components/shared/surface'
import { cn } from '@/lib/utils'
import { Coins, Feather, Flame, KeyRound, type LucideIcon } from 'lucide-react'

interface ResourceEntry {
  key: string
  label: string
  value: number
}

interface TravelerResourcesPanelProps {
  resources: ResourceEntry[]
  title?: string
  layout?: 'grid' | 'row'
  className?: string
}

const resourceIcon: Record<string, LucideIcon> = {
  influence: Feather,
  coin: Coins,
  leverage: KeyRound,
  resolve: Flame,
}

export function TravelerResourcesPanel({
  resources,
  title = 'Traveler Resources',
  layout = 'grid',
  className,
}: TravelerResourcesPanelProps) {
  return (
    <Surface className={className}>
      {title ? (
        <header className="border-b border-border/60 px-4 py-3">
          <h3 className="font-serif text-sm font-semibold tracking-wide">{title}</h3>
        </header>
      ) : null}
      <div
        className={cn(
          'gap-2 p-3',
          layout === 'grid' ? 'grid grid-cols-2' : 'flex flex-wrap',
        )}
      >
        {resources.map((r) => {
          const Icon = resourceIcon[r.key] ?? Feather
          return (
            <div
              key={r.key}
              className="flex items-center gap-2.5 rounded-md border border-border/60 bg-background/50 px-3 py-2"
            >
              <Icon className="size-4 text-primary" strokeWidth={1.5} />
              <div className="leading-tight">
                <p className="font-serif text-lg tabular-nums text-foreground">{r.value}</p>
                <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                  {r.label}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </Surface>
  )
}
