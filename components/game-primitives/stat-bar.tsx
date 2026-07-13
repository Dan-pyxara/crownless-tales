import { cn } from '@/lib/utils'

interface StatBarProps {
  label: string
  value: number
  max?: number
  /** Semantic tone driving the fill color. */
  tone?: 'gold' | 'swamp' | 'blood' | 'steel' | 'neutral'
  hint?: string
  className?: string
}

const toneFill: Record<NonNullable<StatBarProps['tone']>, string> = {
  gold: 'bg-primary',
  swamp: 'bg-accent',
  blood: 'bg-destructive',
  steel: 'bg-chart-3',
  neutral: 'bg-muted-foreground',
}

export function StatBar({
  label,
  value,
  max = 6,
  tone = 'gold',
  hint,
  className,
}: StatBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <span className="font-serif text-sm tabular-nums text-foreground">
          {value}
          <span className="text-muted-foreground">/{max}</span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/60">
        <div className={cn('h-full rounded-full transition-all', toneFill[tone])} style={{ width: `${pct}%` }} />
      </div>
      {hint ? <p className="text-[0.7rem] text-muted-foreground">{hint}</p> : null}
    </div>
  )
}
