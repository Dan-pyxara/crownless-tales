import { describe, expect, it } from 'vitest'
import { applyEffects } from '@/lib/game/engine/apply-effects'
import { cards, createState } from './test-fixtures'

describe('applyEffects', () => {
  it('applies effects with clamps and immutability', () => {
    const state = createState()
    const next = applyEffects([
      { id: 'r', type: 'resource_add', target: 'coin', value: -10, hidden: false, label: '' },
      { id: 's', type: 'region_stat_add', target: 'people', value: 10, hidden: false, label: '' },
      { id: 'rep', type: 'reputation_add', target: 'faction_test', value: 10, hidden: false, label: '' },
      { id: 'route', type: 'route_add', target: 'route_test', value: 10, hidden: false, label: '' },
      { id: 'clock', type: 'clock_add', target: 'clock_test', value: -10, hidden: false, label: '' },
      { id: 'flag', type: 'set_flag', target: 'new_flag', value: true, hidden: false, label: '' },
    ], state)

    expect(next).not.toBe(state)
    expect(state.traveler.resources.coin).toBe(1)
    expect(next.traveler.resources.coin).toBe(0)
    expect(next.regionState.people).toBe(5)
    expect(next.traveler.reputation[0].value).toBe(3)
    expect(next.seasonState.routes.route_test).toBe(5)
    expect(next.taleRunState.clocks[0].value).toBe(0)
    expect(next.regionState.flags.new_flag).toBe(true)
  })

  it('handles cards, unlocks, risks, and chronicle without duplicates', () => {
    const state = createState()
    const next = applyEffects([
      { id: 'card1', type: 'add_card', target: 'card_secret', hidden: false, label: '' },
      { id: 'card2', type: 'add_card', target: 'card_secret', hidden: false, label: '' },
      { id: 'remove', type: 'remove_card', target: 'card_item', hidden: false, label: '' },
      { id: 'unlock1', type: 'unlock_tale', target: 'tale_new', hidden: false, label: '' },
      { id: 'unlock2', type: 'unlock_tale', target: 'tale_new', hidden: false, label: '' },
      { id: 'risk1', type: 'activate_risk', target: 'risk_new', hidden: false, label: '' },
      { id: 'risk2', type: 'activate_risk', target: 'risk_new', hidden: false, label: '' },
      { id: 'risk3', type: 'resolve_risk', target: 'risk_test', hidden: false, label: '' },
      { id: 'chron', type: 'add_chronicle', target: 'chron', value: 'Body', hidden: false, label: 'Title' },
    ], state, { cards })

    expect(next.traveler.secrets.map((card) => card.id)).toEqual(['card_secret'])
    expect(next.traveler.items).toHaveLength(0)
    expect(next.seasonState.unlockedTaleIds.filter((id) => id === 'tale_new')).toHaveLength(1)
    expect(next.regionState.activeRisks).toEqual(['risk_new'])
    expect(next.chronicleEntries[0].title).toBe('Title')
  })
})
