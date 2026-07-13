import { applyEffects } from '@/lib/game/engine/apply-effects'
import { checkRequirements } from '@/lib/game/engine/check-requirements'
import { resolveEnding } from '@/lib/game/engine/resolve-ending'
import type { EngineContent } from '@/lib/game/engine/engine-types'
import type { Choice, GameState, Tale } from '@/types/game'

export interface SelectChoiceResult {
  state: GameState
  accepted: boolean
  reason?: string
}

export function selectChoice(
  choice: Choice | undefined,
  state: GameState,
  tale: Tale,
  content: Pick<EngineContent, 'cards'>,
): SelectChoiceResult {
  if (!choice) {
    return { state, accepted: false, reason: 'Choice does not exist.' }
  }
  if (state.taleRunState.status === 'completed') {
    return { state, accepted: false, reason: 'This Tale is already complete.' }
  }
  if (!checkRequirements(choice.requirements, state)) {
    return { state, accepted: false, reason: 'Requirements are not met.' }
  }

  const allEffects = [...choice.costs, ...choice.visibleEffects, ...choice.hiddenEffects]
  let next = applyEffects(allEffects, state, { cards: content.cards })
  const selectedChoices = [...next.taleRunState.selectedChoices, choice.id]
  const appliedChoices = [
    ...next.taleRunState.appliedChoices,
    {
      sceneId: state.taleRunState.currentSceneId,
      choiceId: choice.id,
      appliedEffects: allEffects.map((effect) => ({ ...effect })),
      appliedAtTurn: next.seasonState.turn,
    },
  ]

  if (choice.endingId) {
    const ending = resolveEnding(tale, next, choice.endingId)
    next = {
      ...next,
      traveler: {
        ...next.traveler,
        endingsDiscovered: next.traveler.endingsDiscovered.includes(ending.title)
          ? next.traveler.endingsDiscovered
          : [...next.traveler.endingsDiscovered, ending.title],
      },
      seasonState: {
        ...next.seasonState,
        completedTaleIds: next.seasonState.completedTaleIds.includes(tale.id)
          ? next.seasonState.completedTaleIds
          : [...next.seasonState.completedTaleIds, tale.id],
      },
      taleRunState: {
        ...next.taleRunState,
        selectedChoices,
        appliedChoices,
        status: 'completed',
        endingId: ending.id,
      },
    }
    return { state: syncRunSnapshot(next), accepted: true }
  }

  if (choice.nextSceneId) {
    next = {
      ...next,
      taleRunState: {
        ...next.taleRunState,
        currentSceneId: choice.nextSceneId,
        selectedChoices,
        appliedChoices,
        sceneHistory: [...next.taleRunState.sceneHistory, choice.nextSceneId],
        visitedScenes: next.taleRunState.visitedScenes.includes(choice.nextSceneId)
          ? next.taleRunState.visitedScenes
          : [...next.taleRunState.visitedScenes, choice.nextSceneId],
      },
    }
  } else {
    const ending = resolveEnding(tale, next)
    next = {
      ...next,
      taleRunState: { ...next.taleRunState, selectedChoices, appliedChoices, status: 'completed', endingId: ending.id },
    }
  }

  return { state: syncRunSnapshot(next), accepted: true }
}

function syncRunSnapshot(state: GameState): GameState {
  return {
    ...state,
    taleRunState: {
      ...state.taleRunState,
      resources: { ...state.traveler.resources },
      regionStats: {
        power: state.regionState.power,
        people: state.regionState.people,
        wealth: state.regionState.wealth,
        order: state.regionState.order,
        fear: state.regionState.fear,
      },
      routes: { ...state.seasonState.routes },
    },
  }
}
