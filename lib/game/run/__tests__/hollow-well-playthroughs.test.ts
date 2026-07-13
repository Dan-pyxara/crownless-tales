import { describe, expect, it } from 'vitest'
import { playHollowWell } from './hollow-well-test-utils'

describe('The Hollow Well real mock playthroughs', () => {
  it('plays reveal the names route', () => {
    const { finalState, summary } = playHollowWell([
      'choice_calm_mudmere_crowd',
      'choice_preserve_grit',
      'choice_challenge_bailiff',
      'choice_copy_names',
      'choice_return_names_publicly',
    ])

    expect(finalState.taleRunState.endingId).toBe('ending_names_returned')
    expect(summary.regionStatChanges.some((change) => change.key === 'people' && change.delta > 0)).toBe(true)
    expect(summary.regionStatChanges.some((change) => change.key === 'power' && change.delta < 0)).toBe(true)
    expect(summary.routeChanges.some((change) => change.key === 'free_marches' && change.delta === 2)).toBe(true)
    expect(summary.cardsGained).toContain('secret_hollow_roll')
    expect(summary.cardsGained).toContain('favour_mudmere_widows')
    expect(summary.endingTitle).toBe('The Names Returned')
  })

  it('plays well sealed route', () => {
    const { finalState, summary } = playHollowWell([
      'choice_let_guards_disperse',
      'choice_allow_well_sealed',
    ])

    expect(finalState.taleRunState.endingId).toBe('ending_well_sealed')
    expect(summary.regionStatChanges.some((change) => change.key === 'power' && change.delta > 0)).toBe(true)
    expect(summary.regionStatChanges.some((change) => change.key === 'people' && change.delta < 0)).toBe(true)
    expect(summary.routeChanges.some((change) => change.key === 'blackfen_holds' && change.delta === 2)).toBe(true)
  })

  it('plays well answers route', () => {
    const { finalState, summary } = playHollowWell([
      'choice_inspect_hollow_well',
      'choice_descend_partway',
      'choice_speak_names_into_well',
      'choice_answer_well_whispers',
    ])

    expect(finalState.taleRunState.endingId).toBe('ending_well_answers')
    expect(summary.regionStatChanges.some((change) => change.key === 'fear' && change.delta > 0)).toBe(true)
    expect(summary.routeChanges.some((change) => change.key === 'bog_wakes' && change.delta === 2)).toBe(true)
    expect(summary.cardsGained).toEqual(expect.arrayContaining(['mark_well_listener', 'mark_name_bound']))
  })
})
