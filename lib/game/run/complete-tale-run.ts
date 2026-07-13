import type { GamePersistence } from '@/lib/game/persistence/game-persistence'
import { buildRunSummary } from '@/lib/game/run/build-run-summary'
import type { GameState, RunSummary, Tale } from '@/types/game'

export async function completeTaleRun({
  finalState,
  initialState,
  persistence,
  tale,
}: {
  tale: Tale
  initialState: GameState
  finalState: GameState
  persistence?: GamePersistence
}): Promise<{ runSummary: RunSummary; finalState: GameState }> {
  const runSummary = buildRunSummary({ tale, initialState, finalState })

  if (persistence) {
    await persistence.saveCompletedRun({
      travelerId: finalState.traveler.id,
      taleId: tale.id,
      runSummary,
      finalState,
    })
  }

  return { runSummary, finalState }
}
