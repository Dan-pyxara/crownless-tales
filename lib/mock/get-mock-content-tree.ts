import {
  mockChoices,
  mockGame,
  mockRegions,
  mockScenes,
  mockSeasons,
  mockTales,
  mockWorlds,
} from '@/data/mock'
import type { ContentTreeNode } from '@/types/game'

/**
 * Assembles the full Game → World → Season → Region → Tale → Scene → Choice → Effect
 * hierarchy as a nested tree for the Studio Content Tree view.
 */
export function getMockContentTree(): ContentTreeNode {
  return {
    id: mockGame.id,
    kind: 'game',
    label: mockGame.title,
    meta: 'Game',
    children: mockWorlds
      .filter((w) => w.gameId === mockGame.id)
      .map((world) => ({
        id: world.id,
        kind: 'world' as const,
        label: world.title,
        meta: 'World',
        children: mockSeasons
          .filter((s) => s.worldId === world.id)
          .map((season) => ({
            id: season.id,
            kind: 'season' as const,
            label: season.title,
            meta: 'Season',
            children: mockRegions
              .filter((r) => r.seasonId === season.id)
              .map((region) => ({
                id: region.id,
                kind: 'region' as const,
                label: region.title,
                meta: `Control: ${region.controlFactionId}`,
                children: mockTales
                  .filter((t) => t.regionId === region.id)
                  .map((tale) => ({
                    id: tale.id,
                    kind: 'tale' as const,
                    label: tale.title,
                    meta: tale.locked ? 'Finale · Locked' : 'Tale',
                    children: mockScenes
                      .filter((sc) => sc.taleId === tale.id)
                      .map((scene) => ({
                        id: scene.id,
                        kind: 'scene' as const,
                        label: scene.title,
                        meta: 'Scene',
                        children: mockChoices
                          .filter((ch) => ch.sceneId === scene.id)
                          .map((choice) => ({
                            id: choice.id,
                            kind: 'choice' as const,
                            label: choice.label,
                            meta: choice.type,
                            children: [
                              ...choice.costs,
                              ...choice.visibleEffects,
                              ...choice.hiddenEffects,
                            ].map((effect) => ({
                              id: effect.id,
                              kind: 'effect' as const,
                              label: effect.label,
                              meta: effect.hidden ? 'Hidden Effect' : 'Effect',
                            })),
                          })),
                      })),
                  })),
              })),
          })),
      })),
  }
}
