import type { Choice, GameCard, GameState, Tale } from '@/types/game'

export const cards: GameCard[] = [
  { id: 'card_secret', kind: 'secret', name: 'Secret', description: 'A secret.' },
  { id: 'card_item', kind: 'item', name: 'Item', description: 'An item.' },
]

export const tale: Tale = {
  id: 'tale_test',
  slug: 'test',
  regionId: 'region_test',
  title: 'Test Tale',
  pitch: 'Pitch',
  localConflict: 'Conflict',
  politicalQuestion: 'Question',
  factionIds: ['faction_test'],
  initialClocks: [{ id: 'clock_test', label: 'Clock', value: 1, max: 3 }],
  startSceneId: 'scene_start',
  endings: [
    {
      id: 'ending_high',
      title: 'High',
      summary: 'High priority.',
      priority: 10,
      requirements: [{ id: 'req_high', type: 'has_card', target: 'card_secret', label: 'Has Secret' }],
    },
    {
      id: 'ending_low',
      title: 'Low',
      summary: 'Low priority.',
      priority: 1,
      requirements: [{ id: 'req_low', type: 'route_at_least', target: 'route_test', value: 1, label: 'Route 1+' }],
    },
    { id: 'ending_fallback', title: 'Fallback', summary: 'Fallback.', isFallback: true },
  ],
  reads: [],
  writes: [],
}

export const nextChoice: Choice = {
  id: 'choice_next',
  sceneId: 'scene_start',
  type: 'influence',
  label: 'Next',
  requirements: [],
  costs: [{ id: 'cost_inf', type: 'resource_add', target: 'influence', value: -1, hidden: false, label: 'Influence -1' }],
  visibleEffects: [{ id: 'eff_people', type: 'region_stat_add', target: 'people', value: 1, hidden: false, label: 'People +1' }],
  hiddenEffects: [{ id: 'eff_clock', type: 'clock_add', target: 'clock_test', value: 1, hidden: true, label: 'Clock +1' }],
  nextSceneId: 'scene_next',
}

export const endingChoice: Choice = {
  id: 'choice_end',
  sceneId: 'scene_next',
  type: 'secret',
  label: 'End',
  requirements: [],
  costs: [],
  visibleEffects: [{ id: 'eff_card', type: 'add_card', target: 'card_secret', hidden: false, label: 'Gain Secret' }],
  hiddenEffects: [],
  endingId: 'ending_high',
}

export function createState(): GameState {
  return {
    traveler: {
      id: 'traveler_test',
      name: 'Tester',
      epithet: 'The Tester',
      pathKey: 'spy',
      resources: { influence: 2, coin: 1, leverage: 1, resolve: 1 },
      titles: [],
      marks: [],
      secrets: [],
      favours: [],
      items: [cards[1]],
      reputation: [{ factionId: 'faction_test', factionName: 'Faction', value: 1 }],
      endingsDiscovered: [],
    },
    regionState: {
      power: 3,
      people: 2,
      wealth: 4,
      order: 2,
      fear: 3,
      activeRisks: ['risk_test'],
      unlockedTales: ['tale_test'],
      flags: { region_flag: true },
    },
    seasonState: {
      seasonId: 'season_test',
      turn: 1,
      regionStates: {
        region_blackfen_marches: { power: 3, people: 2, wealth: 4, order: 2, fear: 3 },
      },
      routes: { route_test: 1 },
      flags: { season_flag: true },
      finaleUnlocked: false,
      unlockedTaleIds: ['tale_test'],
      completedTaleIds: ['tale_done'],
      activeRiskIds: ['risk_test'],
    },
    taleRunState: {
      travelerId: 'traveler_test',
      taleId: 'tale_test',
      resources: { influence: 2, coin: 1, leverage: 1, resolve: 1 },
      regionStats: { power: 3, people: 2, wealth: 4, order: 2, fear: 3 },
      routes: { route_test: 1 },
      flags: { tale_flag: true },
      currentSceneId: 'scene_start',
      clocks: [{ id: 'clock_test', label: 'Clock', value: 1, max: 3 }],
      sceneHistory: ['scene_start'],
      visitedScenes: ['scene_start'],
      visibleChoiceIds: [],
      selectedChoices: ['choice_prior'],
      appliedChoices: [],
      status: 'active',
    },
    chronicleEntries: [],
  }
}
