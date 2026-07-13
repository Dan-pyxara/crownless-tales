import { describe, expect, it } from 'vitest'
import { selectChoice } from '@/lib/game/engine/select-choice'
import { cards, createState, endingChoice, nextChoice, tale } from './test-fixtures'

describe('selectChoice', () => {
  it('blocks missing, failed, and completed selections', () => {
    const state = createState()
    expect(selectChoice(undefined, state, tale, { cards }).accepted).toBe(false)
    const blocked = { ...nextChoice, requirements: [{ id: 'r', type: 'resource_at_least' as const, target: 'coin', value: 99, label: '' }] }
    expect(selectChoice(blocked, state, tale, { cards }).accepted).toBe(false)
    expect(selectChoice(nextChoice, { ...state, taleRunState: { ...state.taleRunState, status: 'completed' } }, tale, { cards }).accepted).toBe(false)
  })

  it('applies costs/effects and advances scene', () => {
    const result = selectChoice(nextChoice, createState(), tale, { cards })
    expect(result.accepted).toBe(true)
    expect(result.state.traveler.resources.influence).toBe(1)
    expect(result.state.regionState.people).toBe(3)
    expect(result.state.taleRunState.clocks[0].value).toBe(2)
    expect(result.state.taleRunState.currentSceneId).toBe('scene_next')
    expect(result.state.taleRunState.visitedScenes).toContain('scene_next')
    expect(result.state.taleRunState.selectedChoices).toContain('choice_next')
    expect(result.state.taleRunState.appliedChoices[0]).toMatchObject({
      sceneId: 'scene_start',
      choiceId: 'choice_next',
    })
    expect(result.state.taleRunState.appliedChoices[0].appliedEffects.map((effect) => effect.id)).toEqual(['cost_inf', 'eff_people', 'eff_clock'])
  })

  it('resolves ending choices', () => {
    const result = selectChoice(endingChoice, createState(), tale, { cards })
    expect(result.accepted).toBe(true)
    expect(result.state.taleRunState.status).toBe('completed')
    expect(result.state.taleRunState.endingId).toBe('ending_high')
    expect(result.state.traveler.secrets[0].id).toBe('card_secret')
  })
})
