import { checkRequirements } from '@/lib/game/engine/check-requirements'
import type { Ending, GameState, Tale } from '@/types/game'

export function resolveEnding(tale: Tale, state: GameState, requestedEndingId?: string): Ending {
  if (requestedEndingId) {
    const requested = tale.endings.find((ending) => ending.id === requestedEndingId)
    if (requested && checkRequirements(requested.requirements, state)) return requested
  }

  const eligible = tale.endings
    .filter((ending) => checkRequirements(ending.requirements, state))
    .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0))

  const ending = eligible[0] ?? tale.endings.find((item) => item.isFallback)
  if (!ending) {
    throw new Error(`Tale "${tale.title}" has no eligible ending and no fallback ending.`)
  }

  return ending
}
