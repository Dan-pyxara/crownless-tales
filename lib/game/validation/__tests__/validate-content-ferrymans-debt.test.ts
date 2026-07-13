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

describe("validateContent against The Ferryman's Debt mock content", () => {
  it('has no critical structural issues', () => {
    const tale = mockTales.find((item) => item.slug === 'ferrymans-debt')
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

    expect(tale!.initialClocks.map((clock) => clock.id)).toEqual([
      'standoff_bloodshed',
      'convoy_suspicion',
      'river_debt',
    ])
    expect(scenes.map((scene) => scene.id)).toEqual([
      'scene_chained_ferry',
      'scene_ferryman_claim',
      'scene_convoy_tarps',
      'scene_village_bank',
      'scene_reedhand_offer',
      'scene_old_writ',
      'scene_midstream_judgment',
    ])
    expect(issues.filter((issue) => issue.severity === 'critical')).toEqual([])
  })
})
