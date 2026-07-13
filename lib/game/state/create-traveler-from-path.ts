import type { ResourceKey, Traveler, TravelerPath } from '@/types/game'

const resourceDefaults: Record<string, Record<ResourceKey, number>> = {
  envoy: { influence: 3, coin: 1, leverage: 1, resolve: 2 },
  broker: { influence: 1, coin: 3, leverage: 1, resolve: 2 },
  spy: { influence: 1, coin: 1, leverage: 3, resolve: 2 },
  warden: { influence: 1, coin: 1, leverage: 1, resolve: 4 },
  outcast: { influence: 2, coin: 1, leverage: 2, resolve: 2 },
}

export function createTravelerFromPath(path: TravelerPath, name = 'Daniel'): Traveler {
  return {
    id: `traveler_${name.toLowerCase().replace(/\s+/g, '_')}`,
    name,
    epithet: path.name,
    pathKey: path.key,
    resources: resourceDefaults[path.key] ?? {
      influence: path.startingResources.influence ?? 0,
      coin: path.startingResources.coin ?? 0,
      leverage: path.startingResources.leverage ?? 0,
      resolve: path.startingResources.resolve ?? 0,
    },
    titles: [],
    marks: [],
    secrets: [],
    favours: [],
    items: [],
    reputation: [
      { factionId: 'house_blackfen', factionName: 'House Blackfen', value: 0 },
      { factionId: 'free_villages', factionName: 'Free Villages', value: 0 },
      { factionId: 'house_sunmere', factionName: 'House Sunmere', value: 0 },
      { factionId: 'blackfen_smugglers', factionName: 'Blackfen Smugglers', value: 0 },
    ],
    endingsDiscovered: [],
  }
}
