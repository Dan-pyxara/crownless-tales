import {
  mockCards,
  mockChoices,
  mockChronicle,
  mockRegions,
  mockRisks,
  mockRoutes,
  mockScenes,
  mockSeasons,
  mockTales,
  mockTraveler,
  mockTravelerPaths,
} from '@/data/mock'
import { createInitialGameState } from '@/lib/game/engine/create-initial-run-state'
import { createTravelerFromPath } from '@/lib/game/state/create-traveler-from-path'
import type { GameState, RegionState, TravelerPath, TravelerPathKey } from '@/types/game'

export function getPlayableBreathingMine(options: { path?: TravelerPath | TravelerPathKey } = {}): {
  cardCatalog: typeof mockCards
  choices: typeof mockChoices
  initialRegionState: RegionState
  initialState: GameState
  regionTitle: string
  risks: typeof mockRisks
  routes: typeof mockRoutes
  scenes: typeof mockScenes
  tale: (typeof mockTales)[number]
} {
  const tale = mockTales.find((item) => item.slug === 'breathing-mine')
  if (!tale) throw new Error('Missing mock Tale: breathing-mine')

  const region = mockRegions.find((item) => item.id === tale.regionId)
  if (!region) throw new Error(`Missing mock Region for Tale: ${tale.id}`)

  const season = mockSeasons.find((item) => item.id === region.seasonId)
  if (!season) throw new Error(`Missing mock Season for Region: ${region.id}`)

  const initialRegionState = Object.fromEntries(
    region.stats.map((stat) => [stat.key, stat.value]),
  ) as RegionState

  const selectedPath =
    typeof options.path === 'string'
      ? mockTravelerPaths.find((path) => path.key === options.path)
      : options.path
  const baseTraveler = selectedPath ? createTravelerFromPath(selectedPath, 'Daniel') : mockTraveler
  const playableTraveler = {
    ...baseTraveler,
    titles: [],
    marks: [],
    secrets: [],
    favours: [...mockTraveler.favours],
    items: [...mockTraveler.items],
    endingsDiscovered: [],
  }

  return {
    cardCatalog: mockCards,
    choices: mockChoices.filter((choice) =>
      mockScenes.some((scene) => scene.taleId === tale.id && scene.id === choice.sceneId),
    ),
    initialRegionState,
    initialState: createInitialGameState({
      chronicleEntries: mockChronicle,
      region,
      routes: mockRoutes,
      season,
      tale,
      traveler: playableTraveler,
    }),
    regionTitle: region.title,
    risks: mockRisks,
    routes: mockRoutes,
    scenes: mockScenes.filter((scene) => scene.taleId === tale.id),
    tale,
  }
}
