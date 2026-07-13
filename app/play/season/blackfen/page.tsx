import { RegionMapScreen } from '@/components/play/region-map-screen'
import { getRegionView } from '@/lib/mock/get-mock-game-state'
import type { TravelerPathKey } from '@/types/game'

export default async function BlackfenSeasonPage({
  searchParams,
}: {
  searchParams?: Promise<{ path?: TravelerPathKey }>
}) {
  const params = await searchParams
  return <RegionMapScreen view={getRegionView()} pathKey={params?.path} />
}
