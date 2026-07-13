import type { GamePersistence, SaveCompletedRunInput } from '@/lib/game/persistence/game-persistence'
import type { GameState, RunSummary } from '@/types/game'

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function createInMemoryGamePersistence(): GamePersistence {
  const latestStatesByTraveler = new Map<string, GameState>()
  const summariesByTraveler = new Map<string, RunSummary[]>()

  return {
    async saveCompletedRun(input: SaveCompletedRunInput) {
      latestStatesByTraveler.set(input.travelerId, cloneJson(input.finalState))
      const summaries = summariesByTraveler.get(input.travelerId) ?? []
      summariesByTraveler.set(input.travelerId, [...summaries, cloneJson(input.runSummary)])
    },

    async loadLatestGameState(travelerId: string) {
      const state = latestStatesByTraveler.get(travelerId)
      return state ? cloneJson(state) : null
    },

    async listRunSummaries(travelerId: string) {
      return cloneJson(summariesByTraveler.get(travelerId) ?? [])
    },
  }
}
