import { selectChoice } from '@/lib/game/engine/select-choice'
import { buildRunSummary } from '@/lib/game/run/build-run-summary'
import { getPlayableHollowWell } from '@/lib/mock/get-playable-hollow-well'
import type { GameState, RunSummary } from '@/types/game'

export function playHollowWell(choiceIds: string[]): {
  initialState: GameState
  finalState: GameState
  summary: RunSummary
  playable: ReturnType<typeof getPlayableHollowWell>
} {
  const playable = getPlayableHollowWell({ path: 'envoy' })
  const initialState = playable.initialState
  const finalState = choiceIds.reduce((state, choiceId) => {
    const choice = playable.choices.find((item) => item.id === choiceId)
    const result = selectChoice(choice, state, playable.tale, { cards: playable.cardCatalog })
    if (!result.accepted) throw new Error(result.reason ?? `Choice rejected: ${choiceId}`)
    return result.state
  }, initialState)

  return {
    initialState,
    finalState,
    playable,
    summary: buildRunSummary({ tale: playable.tale, initialState, finalState }),
  }
}
