import { cn } from '@/lib/utils'
import type { Requirement } from '@/types/game'
import { Lock } from 'lucide-react'

interface RequirementPillProps {
  requirement: Requirement
  met?: boolean
  className?: string
}

export function RequirementPill({ requirement, met = true, className }: RequirementPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[0.72rem] font-medium',
        met
          ? 'border-accent/40 bg-accent/10 text-accent-foreground'
          : 'border-destructive/40 bg-destructive/10 text-destructive',
        className,
      )}
    >
      <Lock className="size-3" />
      {requirement.label}
    </span>
  )
}
