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

describe('validateContent against The Hollow Well mock content', () => {
  it('has no critical structural issues', () => {
    const tale = mockTales.find((item) => item.slug === 'hollow-well')
    expect(tale).toBeDefined()
    const scenes = mockScenes.filter((scene) => scene.taleId === tale!.id)
    const choices = mockChoices.filter((choice) =>
      scenes.some((scene) => scene.id === choice.sceneId),
    )
    const issues = validateContent({
      cards: mockCards,
      choices,
      regions: mockRegions,
      risks: mockRisks,
      routes: mockRoutes,
      scenes,
      tale: tale!,
      tales: mockTales,
    })

    expect(issues.filter((issue) => issue.severity === 'critical')).toEqual([])
  })
})
