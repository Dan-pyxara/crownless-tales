import type { ChoiceType } from '@/types/game'
import {
  Coins,
  Feather,
  Flame,
  Handshake,
  KeyRound,
  Package,
  ScrollText,
  Shuffle,
  Skull,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

type Tone = 'gold' | 'swamp' | 'blood' | 'steel' | 'muted'

export interface ChoiceTypeMeta {
  label: string
  icon: LucideIcon
  tone: Tone
  chip: string
  border: string
}

export const choiceTypeMeta: Record<ChoiceType, ChoiceTypeMeta> = {
  influence: { label: 'Influence', icon: Feather, tone: 'gold', chip: 'bg-primary/10 text-primary', border: 'border-primary/30' },
  coin: { label: 'Coin', icon: Coins, tone: 'gold', chip: 'bg-primary/10 text-primary', border: 'border-primary/30' },
  leverage: { label: 'Leverage', icon: KeyRound, tone: 'swamp', chip: 'bg-accent/15 text-accent-foreground', border: 'border-accent/30' },
  resolve: { label: 'Resolve', icon: Flame, tone: 'blood', chip: 'bg-destructive/10 text-destructive', border: 'border-destructive/30' },
  favour: { label: 'Favour', icon: Handshake, tone: 'swamp', chip: 'bg-accent/15 text-accent-foreground', border: 'border-accent/30' },
  secret: { label: 'Secret', icon: ScrollText, tone: 'steel', chip: 'bg-chart-3/10 text-chart-3', border: 'border-chart-3/30' },
  item: { label: 'Item', icon: Package, tone: 'muted', chip: 'bg-muted text-muted-foreground', border: 'border-border' },
  risk: { label: 'Risk', icon: Skull, tone: 'blood', chip: 'bg-destructive/10 text-destructive', border: 'border-destructive/40' },
  realm_shift: { label: 'Realm Shift', icon: Shuffle, tone: 'gold', chip: 'bg-primary/10 text-primary', border: 'border-primary/40' },
  neutral: { label: 'Neutral', icon: Sparkles, tone: 'muted', chip: 'bg-muted text-muted-foreground', border: 'border-border' },
}
