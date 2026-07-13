import { describe, expect, it } from 'vitest'
import { runUnlockRules } from '@/lib/game/engine/unlock-rules'
import { createState } from './test-fixtures'

describe('runUnlockRules', () => {
  it('applies passing rules and skips failing rules without duplicates', () => {
    const state = createState()
    const next = runUnlockRules([
      {
        id: 'pass',
        label: 'Pass',
        requirements: [{ id: 'r', type: 'route_at_least', target: 'route_test', value: 1, label: '' }],
        effects: [
          { id: 'u1', type: 'unlock_tale', target: 'tale_new', hidden: false, label: '' },
          { id: 'u2', type: 'unlock_tale', target: 'tale_new', hidden: false, label: '' },
          { id: 'risk', type: 'activate_risk', target: 'risk_new', hidden: false, label: '' },
        ],
      },
      {
        id: 'fail',
        label: 'Fail',
        requirements: [{ id: 'r2', type: 'route_at_least', target: 'route_test', value: 99, label: '' }],
        effects: [{ id: 'bad', type: 'unlock_tale', target: 'tale_bad', hidden: false, label: '' }],
      },
    ], state)

    expect(next.seasonState.unlockedTaleIds.filter((id) => id === 'tale_new')).toHaveLength(1)
    expect(next.seasonState.unlockedTaleIds).not.toContain('tale_bad')
    expect(next.regionState.activeRisks).toContain('risk_new')
  })
})
