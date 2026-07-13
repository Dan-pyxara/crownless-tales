import { Surface } from '@/components/shared/surface'
import { cn } from '@/lib/utils'
import type { PressureClock } from '@/types/game'
import { Timer } from 'lucide-react'

interface PressureClockPanelProps {
  clocks: PressureClock[]
  title?: string
  className?: string
}

function Clock({ clock }: { clock: PressureClock }) {
  const danger = clock.value / clock.max >= 0.6
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-serif text-sm text-foreground">{clock.label}</span>
        <span
          className={cn(
            'text-xs tabular-nums',
            danger ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          {clock.value}/{clock.max}
        </span>
      </div>
      <div className="flex flex-wrap gap-1" role="img" aria-label={`${clock.value} of ${clock.max}`}>
        {Array.from({ length: clock.max }).map((_, i) => (
          <span
            key={i}
            className={cn(
              'size-3 rounded-full border',
              i < clock.value
                ? danger
                  ? 'border-destructive bg-destructive'
                  : 'border-primary bg-primary'
                : 'border-border/70 bg-transparent',
            )}
          />
        ))}
      </div>
      {clock.trigger ? (
        <p className="text-[0.7rem] leading-relaxed text-muted-foreground">
          At {clock.max}: {clock.trigger}
        </p>
      ) : null}
    </div>
  )
}

export function PressureClockPanel({
  clocks,
  title = 'Pressure Clocks',
  className,
}: PressureClockPanelProps) {
  return (
    <Surface className={className}>
      <header className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
        <Timer className="size-4 text-destructive" />
        <h3 className="font-serif text-sm font-semibold tracking-wide">{title}</h3>
      </header>
      <div className="grid gap-4 p-4">
        {clocks.map((clock) => (
          <Clock key={clock.id} clock={clock} />
        ))}
      </div>
    </Surface>
  )
}
