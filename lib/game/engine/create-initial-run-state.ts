import type { ChronicleEntry, GameState, Region, RegionState, Route, Season, Tale, Traveler } from '@/types/game'

export function createInitialGameState({
  chronicleEntries,
  region,
  routes,
  season,
  tale,
  traveler,
}: {
  chronicleEntries: ChronicleEntry[]
  region: Region
  routes: Route[]
  season: Season
  tale: Tale
  traveler: Traveler
}): GameState {
  const regionStats = Object.fromEntries(region.stats.map((stat) => [stat.key, stat.value])) as RegionState
  const activeRisks = region.riskIds.slice(0, 2)
  const unlockedTales = region.taleIds.filter((id) => id !== season.finaleTaleId)
  const routeState = Object.fromEntries(routes.map((route) => [route.key, Math.min(route.value, 5)]))

  return {
    traveler: {
      ...traveler,
      resources: { ...traveler.resources },
      titles: [...traveler.titles],
      marks: [...traveler.marks],
      secrets: [...traveler.secrets],
      favours: [...traveler.favours],
      items: [...traveler.items],
      reputation: traveler.reputation.map((entry) => ({ ...entry })),
      endingsDiscovered: [...traveler.endingsDiscovered],
    },
    regionState: {
      ...regionStats,
      activeRisks,
      unlockedTales,
      flags: {},
    },
    seasonState: {
      seasonId: season.id,
      turn: 1,
      regionStates: { [region.id]: regionStats },
      routes: routeState,
      flags: {},
      finaleUnlocked: false,
      unlockedTaleIds: unlockedTales,
      completedTaleIds: [],
      activeRiskIds: activeRisks,
    },
    taleRunState: {
      travelerId: traveler.id,
      taleId: tale.id,
      resources: { ...traveler.resources },
      regionStats,
      routes: routeState,
      flags: {},
      currentSceneId: tale.startSceneId,
      clocks: tale.initialClocks.map((clock) => ({ ...clock })),
      sceneHistory: [tale.startSceneId],
      visitedScenes: [tale.startSceneId],
      visibleChoiceIds: [],
      selectedChoices: [],
      appliedChoices: [],
      status: 'active',
    },
    chronicleEntries: chronicleEntries.map((entry) => ({ ...entry })),
  }
}
