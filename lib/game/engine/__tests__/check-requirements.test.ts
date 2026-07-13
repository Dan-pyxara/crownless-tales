import { describe, expect, it } from 'vitest'
import { checkRequirements } from '@/lib/game/engine/check-requirements'
import { createState } from './test-fixtures'

describe('checkRequirements', () => {
  it('passes empty requirements', () => {
    expect(checkRequirements(undefined, createState())).toBe(true)
    expect(checkRequirements([], createState())).toBe(true)
  })

  it('checks supported requirement types', () => {
    const state = createState()
    expect(checkRequirements([{ id: 'r', type: 'resource_at_least', target: 'influence', value: 2, label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'resource_at_least', target: 'influence', value: 3, label: '' }], state)).toBe(false)
    expect(checkRequirements([{ id: 'r', type: 'region_stat_at_least', target: 'people', value: 2, label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'region_stat_at_least', target: 'people', value: 3, label: '' }], state)).toBe(false)
    expect(checkRequirements([{ id: 'r', type: 'region_stat_at_most', target: 'fear', value: 3, label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'region_stat_at_most', target: 'fear', value: 2, label: '' }], state)).toBe(false)
    expect(checkRequirements([{ id: 'r', type: 'reputation_at_least', target: 'faction_test', value: 1, label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'reputation_at_most', target: 'faction_test', value: 0, label: '' }], state)).toBe(false)
    expect(checkRequirements([{ id: 'r', type: 'has_card', target: 'card_item', label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'has_card', target: 'missing', label: '' }], state)).toBe(false)
    expect(checkRequirements([{ id: 'r', type: 'has_flag', target: 'tale_flag', label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'route_at_least', target: 'route_test', value: 1, label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'clock_at_least', target: 'clock_test', value: 1, label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'clock_at_most', target: 'clock_test', value: 0, label: '' }], state)).toBe(false)
    expect(checkRequirements([{ id: 'r', type: 'choice_selected', target: 'choice_prior', label: '' }], state)).toBe(true)
    expect(checkRequirements([{ id: 'r', type: 'tale_completed', target: 'tale_done', label: '' }], state)).toBe(true)
  })
})
