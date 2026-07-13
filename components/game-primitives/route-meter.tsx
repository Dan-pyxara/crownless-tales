import { cn } from '@/lib/utils'
import type { Route } from '@/types/game'

interface RouteMeterProps {
  route: Route
  className?: string
}

export function RouteMeter({ route, className }: RouteMeterProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-serif text-sm text-foreground">{route.label}</span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {route.value}/{route.max}
        </span>
      </div>
      <div className="flex gap-1" role="img" aria-label={`${route.value} of ${route.max}`}>
        {Array.from({ length: route.max }).map((_, i) => (
          <span
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full',
              i < route.value ? 'bg-accent' : 'bg-border/60',
            )}
          />
        ))}
      </div>
      <p className="text-[0.7rem] leading-relaxed text-muted-foreground">{route.description}</p>
    </div>
  )
}
