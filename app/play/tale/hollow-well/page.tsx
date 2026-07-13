import { TaleRunnerScreen } from '@/components/play/tale-runner-screen'
import { getPlayableHollowWell } from '@/lib/mock/get-playable-hollow-well'
import type { TravelerPathKey } from '@/types/game'

export default async function HollowWellPage({
  searchParams,
}: {
  searchParams?: Promise<{ path?: TravelerPathKey }>
}) {
  const params = await searchParams
  return <TaleRunnerScreen {...getPlayableHollowWell({ path: params?.path })} />
}
