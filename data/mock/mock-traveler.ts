import type { Traveler, TravelerPath } from '@/types/game'
import { mockCards } from './mock-cards'

const card = (id: string) => mockCards.find((c) => c.id === id)!

export const mockTravelerPaths: TravelerPath[] = [
  {
    key: 'envoy',
    name: 'The Envoy',
    description:
      'A voice trusted at every table. You open doors with words where others would need a key or a blade.',
    playStyle: 'Persuasion, diplomacy, and reading a room before it turns on you.',
    startingResources: { influence: 3, coin: 1, leverage: 1, resolve: 2 },
  },
  {
    key: 'broker',
    name: 'The Broker',
    description:
      'Every favour has a price and you keep the ledger. Coin and connections move the marsh more than any oath.',
    playStyle: 'Trade, bribery, and turning debts into leverage.',
    startingResources: { influence: 1, coin: 3, leverage: 1, resolve: 2 },
  },
  {
    key: 'spy',
    name: 'The Spy',
    description:
      'You collect what people bury. Secrets are your currency, and everyone has one worth spending.',
    playStyle: 'Information, blackmail, and quiet routes others cannot see.',
    startingResources: { influence: 1, coin: 1, leverage: 3, resolve: 2 },
  },
  {
    key: 'warden',
    name: 'The Warden',
    description:
      'You hold your ground when others break. Where the marsh takes, you endure and protect.',
    playStyle: 'Resolve, protection, and standing between the people and the tide.',
    startingResources: { influence: 1, coin: 1, leverage: 1, resolve: 4 },
  },
  {
    key: 'outcast',
    name: 'The Outcast',
    description:
      'You owe nothing to anyone and it shows. Doors close, but the ones that open lead somewhere no house would go.',
    playStyle: 'Risk, improvisation, and paths the respectable will never take.',
    startingResources: { influence: 2, coin: 1, leverage: 2, resolve: 2 },
  },
]

export const mockTraveler: Traveler = {
  id: 'traveler_daniel',
  name: 'Daniel',
  epithet: 'The Clever Traveler',
  pathKey: 'spy',
  resources: { influence: 2, coin: 1, leverage: 1, resolve: 3 },
  titles: [card('title_last_torch_thief'), card('title_friend_of_ferryman')],
  marks: [card('mark_mine_touched'), card('mark_oathbreaker')],
  secrets: [card('secret_chapel_pact'), card('secret_missing_heir')],
  favours: [card('favour_ferryman')],
  items: [card('item_miners_oath')],
  reputation: [
    { factionId: 'house_blackfen', factionName: 'House Blackfen', value: -2 },
    { factionId: 'free_villages', factionName: 'Free Villages', value: 3 },
    { factionId: 'house_sunmere', factionName: 'House Sunmere', value: 0 },
    { factionId: 'blackfen_smugglers', factionName: 'Blackfen Smugglers', value: 1 },
  ],
  endingsDiscovered: ['The Last Torch Thief', 'A Quiet Departure', 'The Forgiven Crossing'],
}
