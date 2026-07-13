import { selectChoice } from '@/lib/game/engine/select-choice'
import { buildRunSummary } from '@/lib/game/run/build-run-summary'
import { getPlayableBreathingMine } from '@/lib/mock/get-playable-breathing-mine'

export function getSampleBreathingMineRunSummary() {
  const playable = getPlayableBreathingMine({ path: 'spy' })
  const finalState = ['choice_search_lower_tunnel', 'choice_take_the_pact'].reduce(
    (state, choiceId) => {
      const choice = playable.choices.find((item) => item.id === choiceId)
      const result = selectChoice(choice, state, playable.tale, { cards: playable.cardCatalog })
      if (!result.accepted) throw new Error(result.reason ?? `Choice rejected: ${choiceId}`)
      return result.state
    },
    playable.initialState,
  )

  return buildRunSummary({
    tale: playable.tale,
    initialState: playable.initialState,
    finalState,
  })
}
