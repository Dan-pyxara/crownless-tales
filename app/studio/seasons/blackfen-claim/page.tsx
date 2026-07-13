import { SeasonEditor } from '@/components/studio/season-editor'
import { getRoutes, getSeason } from '@/lib/mock/get-mock-game-state'

export default function StudioSeasonPage() {
  return <SeasonEditor season={getSeason()} routes={getRoutes()} />
}
