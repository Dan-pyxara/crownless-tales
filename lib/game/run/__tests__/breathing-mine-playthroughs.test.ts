import { describe, expect, it } from 'vitest'
import { playBreathingMine } from './breathing-mine-test-utils'

describe('The Breathing Mine real mock playthroughs', () => {
  it('plays controlled reopening route', () => {
    const { finalState, summary } = playBreathingMine([
      'choice_bribe_guard',
      'choice_copy_shift_rolls',
      'choice_reopen_with_worker_tally',
    ])

    expect(summary.selectedChoices).toEqual([
      'choice_bribe_guard',
      'choice_copy_shift_rolls',
      'choice_reopen_with_worker_tally',
    ])
    expect(summary.cardsGained).toContain('secret_erased_shift_rolls')
    expect(summary.routeChanges.some((change) => change.key === 'blackfen_holds' && change.delta === 2)).toBe(true)
    expect(summary.flagsSet.some((flag) => flag.key === 'ashwick_reopened_under_blackfen' && flag.value === true)).toBe(true)
    expect(finalState.taleRunState.endingId).toBe('ending_mine_reopened')
  })

  it('plays worker truth route', () => {
    const { finalState, summary } = playBreathingMine([
      'choice_search_lower_tunnel',
      'choice_speak_erased_names',
    ])

    expect(summary.cardsGained).toEqual(expect.arrayContaining(['secret_chapel_register', 'secret_erased_shift_rolls']))
    expect(summary.regionStatChanges.some((change) => change.key === 'people' && change.delta > 0)).toBe(true)
    expect(summary.regionStatChanges.some((change) => change.key === 'power' && change.delta < 0)).toBe(true)
    expect(summary.routeChanges.some((change) => change.key === 'free_marches' && change.delta === 2)).toBe(true)
    expect(finalState.taleRunState.endingId).toBe('ending_miners_take_control')
  })

  it('plays ancient private evidence route', () => {
    const { finalState, summary } = playBreathingMine([
      'choice_search_lower_tunnel',
      'choice_take_the_pact',
    ])

    expect(summary.cardsGained).toEqual(expect.arrayContaining(['secret_chapel_pact', 'secret_chapel_register']))
    expect(summary.routeChanges.some((change) => change.key === 'traveler_blackmail' && change.delta === 2)).toBe(true)
    expect(finalState.taleRunState.endingId).toBe('ending_last_torch_thief')
  })
})
