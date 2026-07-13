import { TaleRunnerScreen } from '@/components/play/tale-runner-screen'
import { getPlayableFerrymansDebt } from '@/lib/mock/get-playable-ferrymans-debt'

export default function StudioFerrymansDebtPreviewPage() {
  return <TaleRunnerScreen {...getPlayableFerrymansDebt()} showDebug />
}
