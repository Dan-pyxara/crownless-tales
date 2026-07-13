import { TaleRunnerScreen } from '@/components/play/tale-runner-screen'
import { getPlayableFerrymansDebt } from '@/lib/mock/get-playable-ferrymans-debt'
import type { TravelerPathKey } from '@/types/game'

export default async function FerrymansDebtPage({
  searchParams,
}: {
  searchParams?: Promise<{ path?: TravelerPathKey }>
}) {
  const params = await searchParams
  return <TaleRunnerScreen {...getPlayableFerrymansDebt({ path: params?.path })} />
}
