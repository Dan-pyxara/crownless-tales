import { cn } from '@/lib/utils'
import type { Risk } from '@/types/game'
import { AlertTriangle, ShieldAlert, Skull } from 'lucide-react'

interface RiskCardProps {
  risk: Risk
  className?: string
}

const severityMeta: Record<
  Risk['severity'],
  { label: string; icon: typeof AlertTriangle; className: string }
> = {
  low: { label: 'Low', icon: AlertTriangle, className: 'text-primary border-primary/30' },
  medium: { label: 'Medium', icon: ShieldAlert, className: 'text-primary border-primary/40' },
  high: { label: 'High', icon: Skull, className: 'text-destructive border-destructive/40' },
}

export function RiskCard({ risk, className }: RiskCardProps) {
  const meta = severityMeta[risk.severity]
  const Icon = meta.icon
  return (
    <div
      className={cn(
        'rounded-lg border bg-background/50 p-3',
        risk.active ? meta.className : 'border-border/60 opacity-60',
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <Icon className={cn('mt-0.5 size-4 shrink-0', risk.active ? '' : 'text-muted-foreground')} />
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <p className="font-serif text-sm text-foreground">{risk.label}</p>
            <span className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
              {risk.active ? `${meta.label} risk` : 'Dormant'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">{risk.description}</p>
        </div>
      </div>
    </div>
  )
}
