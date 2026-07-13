import type { Season } from '@/types/game'

export const mockSeasons: Season[] = [
  {
    id: 'season_blackfen_claim',
    slug: 'blackfen-claim',
    worldId: 'world_crownless_lands',
    title: 'Season I: The Blackfen Claim',
    subtitle: 'A drowned house, a restless marsh, and a claim no one can prove.',
    politicalQuestion: 'Who rightly holds the Blackfen Marches when the old claim is built on a buried oath?',
    mainHouseId: 'house_blackfen',
    regionId: 'region_blackfen_marches',
    routeKeys: [
      'blackfen_holds',
      'blackfen_reform',
      'free_marches',
      'sunmere_occupation',
      'bog_wakes',
      'traveler_blackmail',
    ],
    finaleTaleId: 'tale_blackfen_claim',
    endings: [
      'Blackfen Holds',
      'Blackfen Reform',
      'The Free Marches',
      'Sunmere Occupation',
      'The Bog Wakes',
      'The Traveler’s Ransom',
    ],
    visualTheme: 'Drowned green and lantern gold — reed marsh under a low, bruised sky.',
  },
]
