import { describe, expect, it } from 'vitest'
import { playHollowWell } from './hollow-well-test-utils'

describe('Hollow Well RunSummary', () => {
  it('serializes and preserves Hollow Well fields', () => {
    const { summary } = playHollowWell([
      'choice_inspect_hollow_well',
      'choice_descend_partway',
      'choice_speak_names_into_well',
      'choice_answer_well_whispers',
    ])
    const parsed = JSON.parse(JSON.stringify(summary))

    expect(parsed.taleId).toBe('tale_hollow_well')
    expect(parsed.traveler.pathKey).toBe('envoy')
    expect(parsed.selectedChoices).toEqual([
      'choice_inspect_hollow_well',
      'choice_descend_partway',
      'choice_speak_names_into_well',
      'choice_answer_well_whispers',
    ])
    expect(parsed.endingId).toBe('ending_well_answers')
    expect(parsed.cardsGained).toEqual(expect.arrayContaining(['mark_well_listener', 'mark_name_bound']))
  })
})
