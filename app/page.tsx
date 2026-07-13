import { StartScreen } from '@/components/play/start-screen'
import { getGame, getSeason } from '@/lib/mock/get-mock-game-state'

export default function Home() {
  return <StartScreen game={getGame()} season={getSeason()} />
}
