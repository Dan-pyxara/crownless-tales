import { describe, expect, it } from 'vitest'
import { playBreathingMine } from './breathing-mine-test-utils'

describe('Breathing Mine RunSummary', () => {
  it('serializes and preserves core fields', () => {
    const { summary } = playBreathingMine([
      'choice_search_lower_tunnel',
      'choice_take_the_pact',
    ])
    const parsed = JSON.parse(JSON.stringify(summary))

    expect(parsed.taleId).toBe('tale_breathing_mine')
    expect(parsed.traveler.pathKey).toBe('spy')
    expect(parsed.selectedChoices).toEqual(['choice_search_lower_tunnel', 'choice_take_the_pact'])
    expect(parsed.endingId).toBe('ending_last_torch_thief')
    expect(parsed.regionStatChanges).toEqual(summary.regionStatChanges)
    expect(Array.isArray(parsed.chronicleEntries)).toBe(true)
  })
})
