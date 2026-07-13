import { TaleRunnerScreen } from '@/components/play/tale-runner-screen'
import { getPlayableHollowWell } from '@/lib/mock/get-playable-hollow-well'

export default function StudioHollowWellPreviewPage() {
  return <TaleRunnerScreen {...getPlayableHollowWell()} showDebug />
}
