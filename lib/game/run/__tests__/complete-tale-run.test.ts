import { describe, expect, it } from 'vitest'
import { createInMemoryGamePersistence } from '@/lib/game/persistence/in-memory-game-persistence'
import { completeTaleRun } from '@/lib/game/run/complete-tale-run'
import { playBreathingMine } from '@/lib/game/run/__tests__/breathing-mine-test-utils'

describe('completeTaleRun', () => {
  it('returns a summary without persistence', async () => {
    const { finalState, initialState, playable } = playBreathingMine([
      'choice_search_lower_tunnel',
      'choice_take_the_pact',
    ])

    const result = await completeTaleRun({
      tale: playable.tale,
      initialState,
      finalState,
    })

    expect(result.runSummary.endingId).toBe('ending_last_torch_thief')
    expect(result.finalState).toBe(finalState)
  })

  it('saves through persistence when provided', async () => {
    const persistence = createInMemoryGamePersistence()
    const { finalState, initialState, playable } = playBreathingMine([
      'choice_bribe_guard',
      'choice_take_ledger',
    ])

    const result = await completeTaleRun({
      tale: playable.tale,
      initialState,
      finalState,
      persistence,
    })

    expect(result.runSummary.endingId).toBe('ending_secret_sold_sunmere')
    expect(await persistence.listRunSummaries(finalState.traveler.id)).toHaveLength(1)
    expect((await persistence.loadLatestGameState(finalState.traveler.id))?.taleRunState.endingId).toBe('ending_secret_sold_sunmere')
  })

  it('keeps RunSummary JSON serializable', async () => {
    const { finalState, initialState, playable } = playBreathingMine([
      'choice_persuade_foreman',
      'choice_leave_it_buried',
    ])
    const { runSummary } = await completeTaleRun({ tale: playable.tale, initialState, finalState })
    const parsed = JSON.parse(JSON.stringify(runSummary))

    expect(parsed.taleId).toBe(playable.tale.id)
    expect(parsed.selectedChoices).toEqual(['choice_persuade_foreman', 'choice_leave_it_buried'])
    expect(parsed.endingId).toBe('ending_mine_sealed')
  })
})
