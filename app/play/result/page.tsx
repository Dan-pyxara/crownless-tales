import { TaleResultScreen } from '@/components/play/tale-result-screen'
import { getTaleResult } from '@/lib/mock/get-mock-game-state'
import { getSampleBreathingMineRunSummary } from '@/lib/mock/get-sample-run-summary'

export default function ResultPage() {
  return <TaleResultScreen result={getTaleResult()} runSummary={getSampleBreathingMineRunSummary()} />
}
