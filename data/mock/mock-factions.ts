import type { Faction } from '@/types/game'

export const mockFactions: Faction[] = [
  {
    id: 'house_blackfen',
    name: 'House Blackfen',
    sigil: 'A black heron over still water',
    disposition: 'rival',
    standing: -1,
    description:
      'The marsh lords who hold the Blackfen Marches by old claim and older debts. They dig where they should not.',
  },
  {
    id: 'free_villages',
    name: 'Free Villages',
    sigil: 'Three hearth-fires bound by a cord',
    disposition: 'ally',
    standing: 2,
    description:
      'Loose commons of fishers, diggers and marsh-farmers who answer to no crown — only to memory and need.',
  },
  {
    id: 'house_sunmere',
    name: 'House Sunmere',
    sigil: 'A gold sun drowning in reeds',
    disposition: 'neutral',
    standing: 0,
    description:
      'A dry-land house from the eastern road, watching the marsh with patient, acquisitive eyes.',
  },
  {
    id: 'blackfen_smugglers',
    name: 'Blackfen Smugglers',
    sigil: 'A lantern with no flame',
    disposition: 'neutral',
    standing: 1,
    description:
      'The men who know every hidden channel. They owe nobody, but everybody owes them.',
  },
  {
    id: 'the_bog',
    name: 'The Bog',
    sigil: 'An open eye beneath the water',
    disposition: 'hostile',
    standing: -2,
    description:
      'Not a faction so much as a presence. The marsh remembers what is buried, and it is beginning to stir.',
  },
]
