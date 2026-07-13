import type { Effect, GameCard, GameState, RegionStatKey, ResourceKey } from '@/types/game'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function addUnique<T extends { id: string }>(items: T[], item: T) {
  return items.some((existing) => existing.id === item.id) ? items : [...items, item]
}

function removeCard(state: GameState, cardId: string): GameState['traveler'] {
  return {
    ...state.traveler,
    titles: state.traveler.titles.filter((card) => card.id !== cardId),
    marks: state.traveler.marks.filter((card) => card.id !== cardId),
    secrets: state.traveler.secrets.filter((card) => card.id !== cardId),
    favours: state.traveler.favours.filter((card) => card.id !== cardId),
    items: state.traveler.items.filter((card) => card.id !== cardId),
  }
}

function addCard(state: GameState, card: GameCard): GameState['traveler'] {
  const traveler = removeCard(state, card.id)
  if (card.kind === 'title') return { ...traveler, titles: [...traveler.titles, card] }
  if (card.kind === 'mark') return { ...traveler, marks: [...traveler.marks, card] }
  if (card.kind === 'secret') return { ...traveler, secrets: [...traveler.secrets, card] }
  if (card.kind === 'favour') return { ...traveler, favours: [...traveler.favours, card] }
  return { ...traveler, items: [...traveler.items, card] }
}

export function applyEffects(
  effects: Effect[] | undefined,
  state: GameState,
  options: { cards?: GameCard[] } = {},
): GameState {
  return (effects ?? []).reduce((current, effect) => {
    const amount = typeof effect.value === 'number' ? effect.value : 0

    switch (effect.type) {
      case 'resource_add': {
        const key = effect.target as ResourceKey
        return {
          ...current,
          traveler: {
            ...current.traveler,
            resources: {
              ...current.traveler.resources,
              [key]: Math.max(0, (current.traveler.resources[key] ?? 0) + amount),
            },
          },
        }
      }
      case 'region_stat_add': {
        const key = effect.target as RegionStatKey
        const nextValue = clamp((current.regionState[key] ?? 0) + amount, 0, 5)
        return {
          ...current,
          regionState: { ...current.regionState, [key]: nextValue },
          seasonState: {
            ...current.seasonState,
            regionStates: {
              ...current.seasonState.regionStates,
              region_blackfen_marches: {
                ...current.seasonState.regionStates.region_blackfen_marches,
                [key]: nextValue,
              },
            },
          },
        }
      }
      case 'reputation_add':
        return {
          ...current,
          traveler: {
            ...current.traveler,
            reputation: current.traveler.reputation.map((entry) =>
              entry.factionId === effect.target
                ? { ...entry, value: clamp(entry.value + amount, -3, 3) }
                : entry,
            ),
          },
        }
      case 'clock_add':
        return {
          ...current,
          taleRunState: {
            ...current.taleRunState,
            clocks: current.taleRunState.clocks.map((clock) =>
              clock.id === effect.target
                ? { ...clock, value: clamp(clock.value + amount, 0, clock.max) }
                : clock,
            ),
          },
        }
      case 'route_add':
        return {
          ...current,
          seasonState: {
            ...current.seasonState,
            routes: {
              ...current.seasonState.routes,
              [effect.target]: clamp((current.seasonState.routes[effect.target] ?? 0) + amount, 0, 5),
            },
          },
        }
      case 'set_flag': {
        const value = typeof effect.value === 'boolean' ? effect.value : true
        return {
          ...current,
          regionState: {
            ...current.regionState,
            flags: { ...current.regionState.flags, [effect.target]: value },
          },
          taleRunState: {
            ...current.taleRunState,
            flags: { ...current.taleRunState.flags, [effect.target]: value },
          },
        }
      }
      case 'add_card': {
        const card = options.cards?.find((item) => item.id === effect.target)
        if (!card) return current
        return { ...current, traveler: addCard(current, card) }
      }
      case 'remove_card':
        return { ...current, traveler: removeCard(current, effect.target) }
      case 'unlock_tale':
        return {
          ...current,
          regionState: {
            ...current.regionState,
            unlockedTales: current.regionState.unlockedTales.includes(effect.target)
              ? current.regionState.unlockedTales
              : [...current.regionState.unlockedTales, effect.target],
          },
          seasonState: {
            ...current.seasonState,
            unlockedTaleIds: current.seasonState.unlockedTaleIds.includes(effect.target)
              ? current.seasonState.unlockedTaleIds
              : [...current.seasonState.unlockedTaleIds, effect.target],
          },
        }
      case 'activate_risk':
        return {
          ...current,
          regionState: {
            ...current.regionState,
            activeRisks: current.regionState.activeRisks.includes(effect.target)
              ? current.regionState.activeRisks
              : [...current.regionState.activeRisks, effect.target],
          },
          seasonState: {
            ...current.seasonState,
            activeRiskIds: current.seasonState.activeRiskIds.includes(effect.target)
              ? current.seasonState.activeRiskIds
              : [...current.seasonState.activeRiskIds, effect.target],
          },
        }
      case 'resolve_risk':
        return {
          ...current,
          regionState: {
            ...current.regionState,
            activeRisks: current.regionState.activeRisks.filter((id) => id !== effect.target),
          },
          seasonState: {
            ...current.seasonState,
            activeRiskIds: current.seasonState.activeRiskIds.filter((id) => id !== effect.target),
          },
        }
      case 'add_chronicle':
        return {
          ...current,
          chronicleEntries: addUnique(current.chronicleEntries, {
            id: `chron_${effect.id}`,
            title: effect.label,
            body: String(effect.value ?? effect.label),
            season: current.seasonState.seasonId,
          }),
        }
      default:
        return current
    }
  }, state)
}
