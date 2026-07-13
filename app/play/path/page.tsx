import { ChooseTravelerPath } from '@/components/play/choose-traveler-path'
import { getTravelerPaths } from '@/lib/mock/get-mock-game-state'

export default function TravelerPathPage() {
  return <ChooseTravelerPath paths={getTravelerPaths()} />
}
