import type { Choice, GameState, Scene } from '@/types/game'

export function getCurrentScene(state: GameState, scenes: Scene[]): Scene | undefined {
  return scenes.find((scene) => scene.id === state.taleRunState.currentSceneId)
}

export function getChoicesForCurrentScene(state: GameState, scenes: Scene[], choices: Choice[]): Choice[] {
  const scene = getCurrentScene(state, scenes)
  if (!scene) return []
  return scene.choiceIds
    .map((choiceId) => choices.find((choice) => choice.id === choiceId))
    .filter(Boolean) as Choice[]
}
