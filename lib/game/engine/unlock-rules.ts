import { applyEffects } from '@/lib/game/engine/apply-effects'
import { checkRequirements } from '@/lib/game/engine/check-requirements'
import type { GameState, UnlockRule } from '@/types/game'

export function runUnlockRules(rules: UnlockRule[] | undefined, state: GameState): GameState {
  return (rules ?? []).reduce((current, rule) => {
    if (!checkRequirements(rule.requirements, current)) return current
    return applyEffects(rule.effects, current)
  }, state)
}
