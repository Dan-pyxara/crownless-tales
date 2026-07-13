import { describe, expect, it } from 'vitest'
import { validateRuntimeState } from '@/lib/game/validation/validate-runtime-state'
import { cards, createState, nextChoice, tale } from '@/lib/game/engine/__tests__/test-fixtures'

describe('validateRuntimeState', () => {
  it('reports invalid runtime state', () => {
    const state = createState()
    const issues = validateRuntimeState({
      ...state,
      traveler: { ...state.traveler, resources: { ...state.traveler.resources, coin: -1 } },
      regionState: { ...state.regionState, fear: 7, activeRisks: ['missing_risk'] },
      seasonState: { ...state.seasonState, routes: { route_test: 7 } },
      taleRunState: {
        ...state.taleRunState,
        currentSceneId: 'missing_scene',
        selectedChoices: ['missing_choice'],
        endingId: 'missing_ending',
        clocks: [{ id: 'clock_test', label: 'Clock', value: 9, max: 3 }],
      },
    }, {
      cards,
      choices: [nextChoice],
      regions: [],
      risks: [],
      routes: [],
      scenes: [],
      tales: [tale],
    })

    expect(issues.map((issue) => issue.id)).toEqual(expect.arrayContaining([
      'runtime_current_scene',
      'runtime_clock_clock_test',
      'runtime_stat_fear',
      'runtime_route_route_test',
      'runtime_resource_coin',
      'runtime_choice_missing_choice',
      'runtime_ending',
      'runtime_risk_missing_risk',
    ]))
  })
})
