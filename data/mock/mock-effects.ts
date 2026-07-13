import type { Effect, EffectType, Requirement, RequirementType } from '@/types/game'

/** Catalog of all effect types with human labels, for the Effect Builder. */
export const effectTypeCatalog: { type: EffectType; label: string; targetLabel: string }[] = [
  { type: 'resource_add', label: 'Resource Add', targetLabel: 'Resource' },
  { type: 'region_stat_add', label: 'Region Stat Add', targetLabel: 'Stat' },
  { type: 'reputation_add', label: 'Reputation Add', targetLabel: 'Faction' },
  { type: 'clock_add', label: 'Clock Add', targetLabel: 'Clock' },
  { type: 'route_add', label: 'Route Add', targetLabel: 'Route' },
  { type: 'set_flag', label: 'Set Flag', targetLabel: 'Flag' },
  { type: 'add_card', label: 'Add Card', targetLabel: 'Card' },
  { type: 'remove_card', label: 'Remove Card', targetLabel: 'Card' },
  { type: 'unlock_tale', label: 'Unlock Tale', targetLabel: 'Tale' },
  { type: 'activate_risk', label: 'Activate Risk', targetLabel: 'Risk' },
  { type: 'resolve_risk', label: 'Resolve Risk', targetLabel: 'Risk' },
  { type: 'add_chronicle', label: 'Add Chronicle Entry', targetLabel: 'Entry' },
]

/** Catalog of requirement types, for the Requirement Builder. */
export const requirementTypeCatalog: {
  type: RequirementType
  label: string
  targetLabel: string
}[] = [
  { type: 'has_card', label: 'Has Card', targetLabel: 'Card' },
  { type: 'not_has_card', label: 'Does Not Have Card', targetLabel: 'Card' },
  { type: 'region_stat_at_least', label: 'Region Stat At Least', targetLabel: 'Stat' },
  { type: 'region_stat_at_most', label: 'Region Stat At Most', targetLabel: 'Stat' },
  { type: 'reputation_at_least', label: 'Reputation At Least', targetLabel: 'Faction' },
  { type: 'resource_at_least', label: 'Resource At Least', targetLabel: 'Resource' },
  { type: 'flag_is', label: 'Flag Is', targetLabel: 'Flag' },
  { type: 'route_at_least', label: 'Route At Least', targetLabel: 'Route' },
]

/** Example configured effects shown in the Effect Builder. */
export const mockExampleEffects: Effect[] = [
  {
    id: 'ex_eff_people',
    type: 'region_stat_add',
    target: 'people',
    value: 1,
    hidden: false,
    label: 'Region Stat Add · People +1',
  },
  {
    id: 'ex_eff_route',
    type: 'route_add',
    target: 'free_marches',
    value: 2,
    hidden: false,
    label: 'Route Add · free_marches +2',
  },
  {
    id: 'ex_eff_card',
    type: 'add_card',
    target: 'secret_chapel_pact',
    hidden: false,
    label: 'Add Card · Chapel Pact',
  },
]

/** Example configured requirements shown in the Requirement Builder. */
export const mockExampleRequirements: Requirement[] = [
  {
    id: 'ex_req_card',
    type: 'has_card',
    target: 'secret_chapel_pact',
    label: 'Has Card · Chapel Pact',
  },
  {
    id: 'ex_req_stat',
    type: 'region_stat_at_least',
    target: 'people',
    value: 4,
    label: 'Region Stat At Least · People ≥ 4',
  },
]
