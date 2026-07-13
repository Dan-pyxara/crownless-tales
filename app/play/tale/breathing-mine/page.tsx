import { TaleRunnerScreen } from '@/components/play/tale-runner-screen'
import { getPlayableBreathingMine } from '@/lib/mock/get-playable-breathing-mine'
import type { TravelerPathKey } from '@/types/game'

export default async function BreathingMinePage({
  searchParams,
}: {
  searchParams?: Promise<{ path?: TravelerPathKey }>
}) {
  const params = await searchParams
  return <TaleRunnerScreen {...getPlayableBreathingMine({ path: params?.path })} />
}
