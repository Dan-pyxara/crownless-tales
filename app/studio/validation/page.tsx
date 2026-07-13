import { ValidationPanel } from '@/components/studio/validation-panel'
import {
  mockCards,
  mockChoices,
  mockRegions,
  mockRisks,
  mockRoutes,
  mockScenes,
  mockTales,
  mockValidationIssues,
} from '@/data/mock'
import { validateContent } from '@/lib/game/validation/validate-content'
import { validateRuntimeState } from '@/lib/game/validation/validate-runtime-state'
import { getPlayableBreathingMine } from '@/lib/mock/get-playable-breathing-mine'

export default function StudioValidationPage() {
  const tale = mockTales.find((item) => item.slug === 'breathing-mine')
  const contentIssues = tale
    ? validateContent({
        cards: mockCards,
        choices: mockChoices,
        regions: mockRegions,
        risks: mockRisks,
        routes: mockRoutes,
        scenes: mockScenes.filter((scene) => scene.taleId === tale.id),
        tale,
        tales: mockTales,
      })
    : []
  const playable = getPlayableBreathingMine()
  const runtimeIssues = validateRuntimeState(playable.initialState, {
    cards: playable.cardCatalog,
    choices: playable.choices,
    regions: mockRegions,
    risks: playable.risks,
    routes: playable.routes,
    scenes: playable.scenes,
    tales: [playable.tale],
  })

  return (
    <ValidationPanel
      sections={[
        { title: 'Content Validation', issues: contentIssues },
        { title: 'Runtime Validation', issues: runtimeIssues },
        { title: 'Design Suggestions', issues: mockValidationIssues },
      ]}
    />
  )
}
