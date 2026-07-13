import type { Region } from '@/types/game'

export const mockRegions: Region[] = [
  {
    id: 'region_blackfen_marches',
    slug: 'blackfen-marches',
    seasonId: 'season_blackfen_claim',
    title: 'Blackfen Marches',
    mapAsset: 'blackfen_marches',
    stats: [
      { key: 'power', label: 'Power', value: 3 },
      { key: 'people', label: 'People', value: 2 },
      { key: 'wealth', label: 'Wealth', value: 4 },
      { key: 'order', label: 'Order', value: 2 },
      { key: 'fear', label: 'Fear', value: 3 },
    ],
    controlFactionId: 'house_blackfen',
    factionIds: [
      'house_blackfen',
      'free_villages',
      'house_sunmere',
      'blackfen_smugglers',
      'the_bog',
    ],
    riskIds: ['risk_house_suspicion', 'risk_mine_collapse', 'risk_bog_stirring'],
    taleIds: [
      'tale_breathing_mine',
      'tale_hollow_well',
      'tale_ferrymans_debt',
      'tale_blackfen_claim',
    ],
  },
]
