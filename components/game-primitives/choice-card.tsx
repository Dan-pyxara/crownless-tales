'use client'

import { EffectPill } from '@/components/game-primitives/effect-pill'
import { RequirementPill } from '@/components/game-primitives/requirement-pill'
import { StatusBadge } from '@/components/game-primitives/status-badge'
import { Surface } from '@/components/shared/surface'
import { choiceTypeMeta } from '@/lib/game-ui'
import { cn } from '@/lib/utils'
import type { Choice } from '@/types/game'
import { ArrowRight, EyeOff } from 'lucide-react'

interface ChoiceCardProps {
  choice: Choice
  selected?: boolean
  disabled?: boolean
  disabledReason?: string
  onSelect?: (choice: Choice) => void
  className?: string
}

export function ChoiceCard({ choice, selected = false, disabled = false, disabledReason, onSelect, className }: ChoiceCardProps) {
  const meta = choiceTypeMeta[choice.type]
  const Icon = meta.icon
  const visibleEffects = [...choice.costs, ...choice.visibleEffects]
  const hasHiddenEffects = choice.hiddenEffects.length > 0

  return (
    <Surface
      as="article"
      variant="inset"
      className={cn(
        'relative overflow-hidden p-4 transition-colors',
        meta.border,
        selected && 'border-primary bg-primary/10',
        disabled && 'opacity-60',
        onSelect && !disabled && 'cursor-pointer hover:border-primary/70 hover:bg-primary/5',
        className,
      )}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect?.(choice)}
        className="absolute inset-0 z-10 disabled:cursor-not-allowed"
        aria-label={choice.label}
      />
      <div className="relative z-20 flex items-start justify-between gap-3 pointer-events-none">
        <div className="min-w-0">
          <StatusBadge tone={meta.tone === 'blood' ? 'blood' : meta.tone === 'swamp' ? 'swamp' : meta.tone === 'steel' ? 'steel' : 'gold'} icon={<Icon className="size-3" />}>
            {meta.label}
          </StatusBadge>
          <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">{choice.label}</h3>
        </div>
        <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground" />
      </div>
      {choice.body ? <p className="relative z-20 mt-2 text-sm leading-relaxed text-muted-foreground pointer-events-none">{choice.body}</p> : null}
      {choice.requirements.length ? (
        <div className="relative z-20 mt-3 flex flex-wrap gap-1.5 pointer-events-none">
          {choice.requirements.map((requirement) => (
            <RequirementPill key={requirement.id} requirement={requirement} met={!disabled} />
          ))}
        </div>
      ) : null}
      {visibleEffects.length || hasHiddenEffects ? (
        <div className="relative z-20 mt-3 flex flex-wrap gap-1.5 pointer-events-none">
          {visibleEffects.map((effect) => (
            <EffectPill key={effect.id} effect={effect} />
          ))}
          {hasHiddenEffects ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-chart-3/40 bg-chart-3/5 px-2 py-0.5 text-[0.72rem] font-medium text-chart-3">
              <EyeOff className="size-3" />
              Hidden consequence set in motion
            </span>
          ) : null}
        </div>
      ) : (
        <p className="relative z-20 mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground pointer-events-none">
          No visible effect
        </p>
      )}
      {choice.possibleReward ? (
        <p className="relative z-20 mt-3 text-xs text-primary pointer-events-none">Possible reward: {choice.possibleReward}</p>
      ) : null}
      {disabled && disabledReason ? (
        <p className="relative z-20 mt-3 rounded-md border border-destructive/30 bg-destructive/10 px-2 py-1 text-xs text-destructive pointer-events-none">
          {disabledReason}
        </p>
      ) : null}
    </Surface>
  )
}
