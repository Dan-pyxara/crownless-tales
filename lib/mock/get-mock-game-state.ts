import {
  mockCards,
  mockChoices,
  mockChronicle,
  mockFactions,
  mockGame,
  mockRegions,
  mockRisks,
  mockRoutes,
  mockRunState,
  mockScenes,
  mockSeasons,
  mockTaleResult,
  mockTales,
  mockTraveler,
  mockTravelerPaths,
  mockWorlds,
} from '@/data/mock'
import type {
  Choice,
  Faction,
  GameCard,
  GameplayScreenView,
  RegionScreenView,
  Risk,
  Tale,
} from '@/types/game'

/* ---- resolved view models ---------------------------------------- */

/* ---- primitive selectors ----------------------------------------- */

export const getGame = () => mockGame
export const getWorld = () => mockWorlds[0]
export const getSeason = () => mockSeasons[0]
export const getTravelerPaths = () => mockTravelerPaths
export const getTraveler = () => mockTraveler
export const getChronicle = () => mockChronicle
export const getTaleResult = () => mockTaleResult
export const getRunState = () => mockRunState
export const getRoutes = () => mockRoutes

export const getFaction = (id: string) => mockFactions.find((f) => f.id === id)
export const getFactionsByIds = (ids: string[]) =>
  ids.map((id) => mockFactions.find((f) => f.id === id)).filter(Boolean) as Faction[]
export const getRisksByIds = (ids: string[]) =>
  ids.map((id) => mockRisks.find((r) => r.id === id)).filter(Boolean) as Risk[]
export const getTalesByIds = (ids: string[]) =>
  ids.map((id) => mockTales.find((t) => t.id === id)).filter(Boolean) as Tale[]
export const getCardsByIds = (ids: string[]) =>
  ids.map((id) => mockCards.find((c) => c.id === id)).filter(Boolean) as GameCard[]

export const getTaleBySlug = (slug: string) => mockTales.find((t) => t.slug === slug)
export const getScene = (id: string) => mockScenes.find((s) => s.id === id)
export const getChoicesForScene = (sceneId: string) =>
  mockChoices.filter((c) => c.sceneId === sceneId)

/* ---- composite selectors ----------------------------------------- */

const RESOURCE_LABELS: Record<string, string> = {
  influence: 'Influence',
  coin: 'Coin',
  leverage: 'Leverage',
  resolve: 'Resolve',
}

export function getRegionView(): RegionScreenView {
  const region = mockRegions[0]
  return {
    region,
    controlFaction: getFaction(region.controlFactionId)!,
    factions: getFactionsByIds(region.factionIds),
    risks: getRisksByIds(region.riskIds),
    routes: mockRoutes,
    tales: getTalesByIds(region.taleIds),
  }
}

export function getGameplayView(taleSlug: string, sceneId?: string): GameplayScreenView | null {
  const tale = getTaleBySlug(taleSlug)
  if (!tale) return null
  const region = mockRegions.find((r) => r.id === tale.regionId)
  const scene = getScene(sceneId ?? tale.startSceneId)
  if (!scene) return null

  return {
    tale,
    regionTitle: region?.title ?? '',
    scene,
    choices: getChoicesForScene(scene.id),
    clocks: tale.initialClocks,
    resources: Object.entries(mockTraveler.resources).map(([key, value]) => ({
      key,
      label: RESOURCE_LABELS[key] ?? key,
      value,
    })),
    cards: [
      ...mockTraveler.favours,
      ...mockTraveler.secrets,
      ...mockTraveler.items,
    ],
  }
}

export function getResourceList(resources: Record<string, number>) {
  return Object.entries(resources).map(([key, value]) => ({
    key,
    label: RESOURCE_LABELS[key] ?? key,
    value,
  }))
}
