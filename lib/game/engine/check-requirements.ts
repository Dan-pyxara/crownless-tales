import type { GameState, RegionStatKey, Requirement, ResourceKey } from '@/types/game'

function travelerCards(state: GameState) {
  return [
    ...state.traveler.titles,
    ...state.traveler.marks,
    ...state.traveler.secrets,
    ...state.traveler.favours,
    ...state.traveler.items,
  ]
}

function numericValue(value: Requirement['value']) {
  return typeof value === 'number' ? value : 0
}

function flagValue(value: Requirement['value']) {
  return typeof value === 'boolean' ? value : true
}

export function checkRequirements(
  requirements: Requirement[] | undefined,
  state: GameState,
): boolean {
  return (requirements ?? []).every((requirement) => {
    switch (requirement.type) {
      case 'resource_at_least':
        return (state.traveler.resources[requirement.target as ResourceKey] ?? 0) >= numericValue(requirement.value)
      case 'region_stat_at_least':
        return (state.regionState[requirement.target as RegionStatKey] ?? 0) >= numericValue(requirement.value)
      case 'region_stat_at_most':
        return (state.regionState[requirement.target as RegionStatKey] ?? 0) <= numericValue(requirement.value)
      case 'reputation_at_least':
        return (state.traveler.reputation.find((entry) => entry.factionId === requirement.target)?.value ?? 0) >= numericValue(requirement.value)
      case 'reputation_at_most':
        return (state.traveler.reputation.find((entry) => entry.factionId === requirement.target)?.value ?? 0) <= numericValue(requirement.value)
      case 'has_card':
        return travelerCards(state).some((card) => card.id === requirement.target)
      case 'not_has_card':
        return !travelerCards(state).some((card) => card.id === requirement.target)
      case 'has_flag':
        return state.regionState.flags[requirement.target] === flagValue(requirement.value) || state.seasonState.flags[requirement.target] === flagValue(requirement.value) || state.taleRunState.flags[requirement.target] === flagValue(requirement.value)
      case 'flag_is':
        return state.regionState.flags[requirement.target] === requirement.value || state.seasonState.flags[requirement.target] === requirement.value || state.taleRunState.flags[requirement.target] === requirement.value
      case 'route_at_least':
        return (state.seasonState.routes[requirement.target] ?? 0) >= numericValue(requirement.value)
      case 'clock_at_least':
        return (state.taleRunState.clocks.find((clock) => clock.id === requirement.target)?.value ?? 0) >= numericValue(requirement.value)
      case 'clock_at_most':
        return (state.taleRunState.clocks.find((clock) => clock.id === requirement.target)?.value ?? 0) <= numericValue(requirement.value)
      case 'choice_selected':
        return state.taleRunState.selectedChoices.includes(requirement.target)
      case 'tale_completed':
        return state.seasonState.completedTaleIds.includes(requirement.target)
      default:
        return false
    }
  })
}
