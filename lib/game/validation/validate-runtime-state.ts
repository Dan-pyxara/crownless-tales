import type { EngineContent } from '@/lib/game/engine/engine-types'
import type { GameState, RegionStatKey, ResourceKey, ValidationIssue } from '@/types/game'

const resourceKeys: ResourceKey[] = ['influence', 'coin', 'leverage', 'resolve']
const regionStatKeys: RegionStatKey[] = ['power', 'people', 'wealth', 'order', 'fear']

function issue(
  id: string,
  message: string,
  scope: string,
  severity: ValidationIssue['severity'] = 'warning',
): ValidationIssue {
  return { id, message, scope, severity }
}

export function validateRuntimeState(state: GameState, content: EngineContent): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const sceneIds = new Set(content.scenes.map((scene) => scene.id))
  const choiceIds = new Set(content.choices.map((choice) => choice.id))
  const endingIds = new Set(content.tales.flatMap((tale) => tale.endings.map((ending) => ending.id)))
  const riskIds = new Set(content.risks.map((risk) => risk.id))
  const cardIds = new Set(content.cards.map((card) => card.id))

  if (!sceneIds.has(state.taleRunState.currentSceneId)) {
    issues.push(issue('runtime_current_scene', `Current scene "${state.taleRunState.currentSceneId}" does not exist.`, 'Runtime', 'critical'))
  }

  state.taleRunState.clocks.forEach((clock) => {
    if (clock.value < 0 || clock.value > clock.max) {
      issues.push(issue(`runtime_clock_${clock.id}`, `Clock "${clock.label}" is outside 0..${clock.max}.`, 'Runtime', 'critical'))
    }
  })

  regionStatKeys.forEach((key) => {
    if (state.regionState[key] < 0 || state.regionState[key] > 5) {
      issues.push(issue(`runtime_stat_${key}`, `Region stat "${key}" is outside 0..5.`, 'Runtime', 'critical'))
    }
  })

  state.traveler.reputation.forEach((entry) => {
    if (entry.value < -3 || entry.value > 3) {
      issues.push(issue(`runtime_rep_${entry.factionId}`, `Reputation "${entry.factionName}" is outside -3..3.`, 'Runtime'))
    }
  })

  Object.entries(state.seasonState.routes).forEach(([key, value]) => {
    if (value < 0 || value > 5) {
      issues.push(issue(`runtime_route_${key}`, `Route "${key}" is outside 0..5.`, 'Runtime'))
    }
  })

  resourceKeys.forEach((key) => {
    if (state.traveler.resources[key] < 0) {
      issues.push(issue(`runtime_resource_${key}`, `Resource "${key}" is negative.`, 'Runtime', 'critical'))
    }
  })

  state.taleRunState.selectedChoices.forEach((choiceId) => {
    if (!choiceIds.has(choiceId)) {
      issues.push(issue(`runtime_choice_${choiceId}`, `Selected choice "${choiceId}" does not exist.`, 'Runtime'))
    }
  })

  if (state.taleRunState.endingId && !endingIds.has(state.taleRunState.endingId)) {
    issues.push(issue('runtime_ending', `Ending "${state.taleRunState.endingId}" does not exist.`, 'Runtime', 'critical'))
  }

  state.regionState.activeRisks.forEach((riskId) => {
    if (!riskIds.has(riskId)) {
      issues.push(issue(`runtime_risk_${riskId}`, `Active risk "${riskId}" does not exist.`, 'Runtime'))
    }
  })

  const cards = [
    ...state.traveler.titles,
    ...state.traveler.marks,
    ...state.traveler.secrets,
    ...state.traveler.favours,
    ...state.traveler.items,
  ]
  cards.forEach((card) => {
    if (!cardIds.has(card.id)) {
      issues.push(issue(`runtime_card_${card.id}`, `Traveler card "${card.id}" does not exist in catalog.`, 'Runtime'))
    }
  })

  return issues
}
