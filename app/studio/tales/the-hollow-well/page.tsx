import { TaleEditor } from '@/components/studio/tale-editor'
import {
  mockChoices,
  mockExampleEffects,
  mockExampleRequirements,
  mockScenes,
  mockTales,
  mockValidationIssues,
} from '@/data/mock'
import { getFactionsByIds } from '@/lib/mock/get-mock-game-state'
import { notFound } from 'next/navigation'

export default function StudioHollowWellPage() {
  const tale = mockTales.find((item) => item.slug === 'hollow-well')
  if (!tale) notFound()
  return (
    <TaleEditor
      tale={tale}
      factions={getFactionsByIds(tale.factionIds)}
      scenes={mockScenes.filter((scene) => scene.taleId === tale.id)}
      choices={mockChoices.filter((choice) => choice.sceneId === tale.startSceneId)}
      effects={mockExampleEffects}
      requirements={mockExampleRequirements}
      validationIssues={mockValidationIssues.filter((issue) =>
        issue.scope.includes('The Hollow Well') ||
        issue.scope.includes('Mudmere') ||
        issue.scope.includes('Well'),
      )}
      previewHref="/studio/preview/the-hollow-well"
    />
  )
}
