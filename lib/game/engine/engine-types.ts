import type { Choice, GameCard, Region, Risk, Route, Scene, Tale } from '@/types/game'

export interface EngineContent {
  cards: GameCard[]
  choices: Choice[]
  regions: Region[]
  risks: Risk[]
  routes: Route[]
  scenes: Scene[]
  tales: Tale[]
}

export interface StateValidationContent extends EngineContent {
  tale: Tale
}
