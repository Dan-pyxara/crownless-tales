import type { GameState, RunSummary } from '@/types/game'

export type SaveCompletedRunInput = {
  travelerId: string
  taleId: string
  runSummary: RunSummary
  finalState: GameState
}

export type GamePersistence = {
  saveCompletedRun(input: SaveCompletedRunInput): Promise<void>
  loadLatestGameState(travelerId: string): Promise<GameState | null>
  listRunSummaries(travelerId: string): Promise<RunSummary[]>
}
