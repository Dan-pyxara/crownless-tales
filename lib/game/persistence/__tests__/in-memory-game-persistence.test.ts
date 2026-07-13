import { describe, expect, it } from 'vitest'
import { createInMemoryGamePersistence } from '@/lib/game/persistence/in-memory-game-persistence'
import { playBreathingMine } from '@/lib/game/run/__tests__/breathing-mine-test-utils'

describe('createInMemoryGamePersistence', () => {
  it('saves a completed run, lists summaries, and loads latest state', async () => {
    const persistence = createInMemoryGamePersistence()
    const { finalState, summary } = playBreathingMine([
      'choice_search_lower_tunnel',
      'choice_take_the_pact',
    ])

    await persistence.saveCompletedRun({
      travelerId: finalState.traveler.id,
      taleId: summary.taleId,
      runSummary: summary,
      finalState,
    })

    const summaries = await persistence.listRunSummaries(finalState.traveler.id)
    const latest = await persistence.loadLatestGameState(finalState.traveler.id)

    expect(summaries).toHaveLength(1)
    expect(summaries[0].endingId).toBe('ending_last_torch_thief')
    expect(latest?.taleRunState.endingId).toBe('ending_last_torch_thief')
  })

  it('does not mix travelers', async () => {
    const persistence = createInMemoryGamePersistence()
    const runA = playBreathingMine(['choice_bribe_guard', 'choice_take_ledger'])
    const runB = playBreathingMine(['choice_persuade_foreman', 'choice_leave_it_buried'])
    const travelerB = {
      ...runB.finalState,
      traveler: { ...runB.finalState.traveler, id: 'traveler_other', name: 'Other' },
    }

    await persistence.saveCompletedRun({
      travelerId: runA.finalState.traveler.id,
      taleId: runA.summary.taleId,
      runSummary: runA.summary,
      finalState: runA.finalState,
    })
    await persistence.saveCompletedRun({
      travelerId: travelerB.traveler.id,
      taleId: runB.summary.taleId,
      runSummary: { ...runB.summary, traveler: { ...runB.summary.traveler, id: travelerB.traveler.id, name: travelerB.traveler.name } },
      finalState: travelerB,
    })

    expect(await persistence.listRunSummaries(runA.finalState.traveler.id)).toHaveLength(1)
    expect(await persistence.listRunSummaries(travelerB.traveler.id)).toHaveLength(1)
    expect((await persistence.loadLatestGameState(travelerB.traveler.id))?.traveler.name).toBe('Other')
  })

  it('returns defensive copies', async () => {
    const persistence = createInMemoryGamePersistence()
    const { finalState, summary } = playBreathingMine(['choice_search_lower_tunnel', 'choice_take_the_pact'])
    await persistence.saveCompletedRun({
      travelerId: finalState.traveler.id,
      taleId: summary.taleId,
      runSummary: summary,
      finalState,
    })

    const summaries = await persistence.listRunSummaries(finalState.traveler.id)
    summaries[0].selectedChoices.push('mutated')

    expect((await persistence.listRunSummaries(finalState.traveler.id))[0].selectedChoices).not.toContain('mutated')
  })
})
