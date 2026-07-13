import type { Requirement } from '@/types/game'

const labels: Record<string, string> = {
  influence: 'Influence',
  coin: 'Coin',
  leverage: 'Leverage',
  resolve: 'Resolve',
  power: 'Power',
  people: 'People',
  wealth: 'Wealth',
  order: 'Order',
  fear: 'Fear',
}

export function formatRequirement(requirement: Requirement): string {
  const target = labels[requirement.target] ?? requirement.target
  if (requirement.label) return requirement.label

  switch (requirement.type) {
    case 'resource_at_least':
    case 'region_stat_at_least':
    case 'reputation_at_least':
    case 'route_at_least':
    case 'clock_at_least':
      return `Requires: ${target} ${requirement.value}+`
    case 'region_stat_at_most':
    case 'reputation_at_most':
    case 'clock_at_most':
      return `Requires: ${target} <= ${requirement.value}`
    case 'has_card':
      return `Requires card: ${target}`
    case 'not_has_card':
      return `Requires missing card: ${target}`
    case 'has_flag':
    case 'flag_is':
      return `Requires flag: ${target}`
    case 'choice_selected':
      return `Requires choice: ${target}`
    case 'tale_completed':
      return `Requires completed Tale: ${target}`
    default:
      return `Requires: ${target}`
  }
}
