import { ChronicleScreen } from '@/components/play/chronicle-screen'
import { getChronicle } from '@/lib/mock/get-mock-game-state'

export default function ChroniclePage() {
  return <ChronicleScreen entries={getChronicle()} />
}
