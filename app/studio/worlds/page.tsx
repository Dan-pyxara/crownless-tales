import { WorldEditor } from '@/components/studio/world-editor'
import { getWorld } from '@/lib/mock/get-mock-game-state'

export default function StudioWorldsPage() {
  return <WorldEditor world={getWorld()} />
}
