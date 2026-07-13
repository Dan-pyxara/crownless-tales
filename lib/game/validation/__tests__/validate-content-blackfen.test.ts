import { describe, expect, it } from 'vitest'
import {
  mockCards,
  mockChoices,
  mockRegions,
  mockRisks,
  mockRoutes,
  mockScenes,
  mockTales,
} from '@/data/mock'
import { validateContent } from '@/lib/game/validation/validate-content'

describe('validateContent against real Blackfen mock content', () => {
  it('has no critical structural issues for The Breathing Mine', () => {
    const tale = mockTales.find((item) => item.slug === 'breathing-mine')
    expect(tale).toBeDefined()
    const issues = validateContent({
      cards: mockCards,
      choices: mockChoices.filter((choice) =>
        mockScenes.some((scene) => scene.taleId === tale!.id && scene.id === choice.sceneId),
      ),
      regions: mockRegions,
      risks: mockRisks,
      routes: mockRoutes,
      scenes: mockScenes.filter((scene) => scene.taleId === tale!.id),
      tale: tale!,
      tales: mockTales,
    })

    expect(issues.filter((issue) => issue.severity === 'critical')).toEqual([])
  })
})
