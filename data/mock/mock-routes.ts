import type { Route } from '@/types/game'

export const mockRoutes: Route[] = [
  {
    id: 'route_blackfen_holds',
    key: 'blackfen_holds',
    label: 'Blackfen Holds',
    description: 'House Blackfen keeps its claim by force and silence.',
    value: 2,
    max: 6,
  },
  {
    id: 'route_blackfen_reform',
    key: 'blackfen_reform',
    label: 'Blackfen Reform',
    description: 'The house bends, trading old cruelties for a fragile legitimacy.',
    value: 0,
    max: 6,
  },
  {
    id: 'route_free_marches',
    key: 'free_marches',
    label: 'Free Marches',
    description: 'The villages rise into a self-governing commons.',
    value: 1,
    max: 6,
  },
  {
    id: 'route_sunmere_occupation',
    key: 'sunmere_occupation',
    label: 'Sunmere Occupation',
    description: 'House Sunmere marches in under the banner of order.',
    value: 0,
    max: 6,
  },
  {
    id: 'route_bog_wakes',
    key: 'bog_wakes',
    label: 'Bog Wakes',
    description: 'What sleeps beneath the marsh opens its eye.',
    value: 0,
    max: 6,
  },
  {
    id: 'route_traveler_blackmail',
    key: 'traveler_blackmail',
    label: 'Traveler Blackmail',
    description: 'You hold every secret and let no one forget it.',
    value: 0,
    max: 6,
  },
]
