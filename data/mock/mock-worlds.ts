import type { World } from '@/types/game'

export const mockWorlds: World[] = [
  {
    id: 'world_crownless_lands',
    slug: 'the-crownless-lands',
    gameId: 'game_crownless_tales',
    title: 'The Crownless Lands',
    description:
      'A drowned kingdom of marsh houses and free villages where the crown vanished a generation ago and never returned.',
    premise:
      'With no monarch to appeal to, power is claimed and lost through debts, secrets, and the slow memory of the land itself. Travelers move between Tales, and every choice leaves a mark on the realm.',
    tone: 'Serious political fantasy. Bleak, wet, and human. No heroes — only consequences.',
    metadata: {
      genre: 'Political narrative strategy',
      pointOfView: 'Traveling outsider',
      contentRating: 'Mature themes',
      canonAuthor: 'Editorial team',
    },
  },
]
