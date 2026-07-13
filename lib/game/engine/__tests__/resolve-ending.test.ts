import { describe, expect, it } from 'vitest'
import { resolveEnding } from '@/lib/game/engine/resolve-ending'
import { cards, createState, tale } from './test-fixtures'

describe('resolveEnding', () => {
  it('chooses eligible ending by priority and requested ending when valid', () => {
    const state = createState()
    const withCard = { ...state, traveler: { ...state.traveler, secrets: [cards[0]] } }
    expect(resolveEnding(tale, withCard).id).toBe('ending_high')
    expect(resolveEnding(tale, withCard, 'ending_low').id).toBe('ending_low')
  })

  it('uses fallback and throws without fallback', () => {
    const state = { ...createState(), seasonState: { ...createState().seasonState, routes: { route_test: 0 } } }
    expect(resolveEnding(tale, state).id).toBe('ending_fallback')
    expect(() => resolveEnding({ ...tale, endings: [] }, state)).toThrow('no eligible ending')
  })
})
