import { RegionEditor } from '@/components/studio/region-editor'
import { getRegionView } from '@/lib/mock/get-mock-game-state'

export default function StudioRegionPage() {
  return <RegionEditor view={getRegionView()} />
}
