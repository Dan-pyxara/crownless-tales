import { cn } from '@/lib/utils'
import type { CardKind, GameCard } from '@/types/game'
import { Award, Fingerprint, Handshake, Package, ScrollText, type LucideIcon } from 'lucide-react'

interface CardTileProps {
  card: GameCard
  className?: string
  compact?: boolean
}

const kindMeta: Record<CardKind, { label: string; icon: LucideIcon; accent: string }> = {
  title: { label: 'Title', icon: Award, accent: 'text-primary' },
  mark: { label: 'Mark', icon: Fingerprint, accent: 'text-destructive' },
  secret: { label: 'Secret', icon: ScrollText, accent: 'text-chart-3' },
  favour: { label: 'Favour', icon: Handshake, accent: 'text-accent' },
  item: { label: 'Item', icon: Package, accent: 'text-muted-foreground' },
}

export function CardTile({ card, className, compact = false }: CardTileProps) {
  const meta = kindMeta[card.kind]
  const Icon = meta.icon
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-lg border border-border/70 bg-gradient-to-b from-card to-background/40 p-3 transition-colors hover:border-primary/40',
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className={cn('size-4', meta.accent)} strokeWidth={1.5} />
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {meta.label}
        </span>
      </div>
      <p className="mt-2 font-serif text-sm text-foreground">{card.name}</p>
      {!compact ? (
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{card.description}</p>
      ) : null}
    </div>
  )
}
