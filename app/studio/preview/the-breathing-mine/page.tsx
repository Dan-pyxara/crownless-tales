import { TaleRunnerScreen } from '@/components/play/tale-runner-screen'
import { getPlayableBreathingMine } from '@/lib/mock/get-playable-breathing-mine'

export default function StudioPreviewPage() {
  return <TaleRunnerScreen {...getPlayableBreathingMine()} showDebug />
}
