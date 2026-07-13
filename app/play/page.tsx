import { StartScreen } from '@/components/play/start-screen'
import { getGame, getSeason } from '@/lib/mock/get-mock-game-state'

export default function PlayPage() {
  return <StartScreen game={getGame()} season={getSeason()} />
}
