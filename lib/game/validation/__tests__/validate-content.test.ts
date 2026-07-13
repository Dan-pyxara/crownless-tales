import { describe, expect, it } from 'vitest'
import { validateContent } from '@/lib/game/validation/validate-content'
import { cards, nextChoice, tale } from '@/lib/game/engine/__tests__/test-fixtures'

describe('validateContent', () => {
  it('validates malformed content', () => {
    const issues = validateContent({
      cards,
      choices: [{ ...nextChoice, label: '', nextSceneId: 'missing' }],
      regions: [],
      risks: [],
      routes: [],
      scenes: [{ id: 'scene_start', taleId: tale.id, title: '', body: '', onEnterEffects: [], choiceIds: ['choice_next'] }],
      tale: { ...tale, endings: tale.endings.filter((ending) => !ending.isFallback) },
      tales: [tale],
    })

    expect(issues.some((issue) => issue.id === 'missing_fallback')).toBe(true)
    expect(issues.some((issue) => issue.id.startsWith('choice_label'))).toBe(true)
    expect(issues.some((issue) => issue.id.startsWith('bad_next'))).toBe(true)
  })
})
