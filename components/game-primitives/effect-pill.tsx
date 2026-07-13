import { cn } from '@/lib/utils'
import type { Effect } from '@/types/game'
import { EyeOff } from 'lucide-react'

interface EffectPillProps {
  effect: Effect
  /** Force hidden styling even for a visible effect (e.g. studio previews). */
  revealHidden?: boolean
  className?: string
}

export function EffectPill({ effect, revealHidden = false, className }: EffectPillProps) {
  const hidden = effect.hidden
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[0.72rem] font-medium',
        hidden
          ? 'border-dashed border-chart-3/40 bg-chart-3/5 text-chart-3'
          : 'border-border bg-background/60 text-foreground',
        className,
      )}
    >
      {hidden ? <EyeOff className="size-3" /> : null}
      {hidden && !revealHidden ? 'Hidden effect' : effect.label}
    </span>
  )
}
