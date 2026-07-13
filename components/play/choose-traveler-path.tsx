import { ChooseTravelerPathClient } from '@/components/play/choose-traveler-path-client'
import type { TravelerPath, TravelerPathKey } from '@/types/game'

export function ChooseTravelerPath({ paths, selectedKey = 'spy' }: { paths: TravelerPath[]; selectedKey?: TravelerPathKey }) {
  return <ChooseTravelerPathClient paths={paths} selectedKey={selectedKey} />
}
