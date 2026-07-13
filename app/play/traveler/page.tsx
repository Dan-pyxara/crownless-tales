import { TravelerProfileScreen } from '@/components/play/traveler-profile-screen'
import { getTraveler } from '@/lib/mock/get-mock-game-state'

export default function TravelerPage() {
  return <TravelerProfileScreen traveler={getTraveler()} />
}
