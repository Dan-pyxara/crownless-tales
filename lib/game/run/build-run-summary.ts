import type {
  ChronicleEntry,
  ClockChange,
  FlagScope,
  GameCard,
  GameState,
  RegionStatKey,
  RunSummary,
  Tale,
  ValueChange,
} from '@/types/game'

const regionStatKeys: RegionStatKey[] = ['power', 'people', 'wealth', 'order', 'fear']

function diffNumbers(initial: Record<string, number>, final: Record<string, number>): ValueChange[] {
  const keys = Array.from(new Set([...Object.keys(initial), ...Object.keys(final)])).sort()
  return keys
    .map((key) => {
      const before = initial[key] ?? 0
      const after = final[key] ?? 0
      return { key, before, after, delta: after - before }
    })
    .filter((change) => change.delta !== 0)
}

function cardIds(state: GameState): string[] {
  return [
    ...state.traveler.titles,
    ...state.traveler.marks,
    ...state.traveler.secrets,
    ...state.traveler.favours,
    ...state.traveler.items,
  ].map((card: GameCard) => card.id)
}

function diffIds(initial: string[], final: string[]) {
  const initialSet = new Set(initial)
  const finalSet = new Set(final)
  return {
    gained: final.filter((id) => !initialSet.has(id)),
    lost: initial.filter((id) => !finalSet.has(id)),
  }
}

function flagsSet(scope: FlagScope, initial: Record<string, boolean>, final: Record<string, boolean>) {
  return Object.entries(final)
    .filter(([key, value]) => initial[key] !== value)
    .map(([key, value]) => ({ scope, key, value }))
}

function chronicleDiff(initial: ChronicleEntry[], final: ChronicleEntry[]) {
  const initialIds = new Set(initial.map((entry) => entry.id))
  return final.filter((entry) => !initialIds.has(entry.id))
}

export function buildRunSummary({
  completedAt,
  finalState,
  initialState,
  startedAt,
  tale,
}: {
  tale: Tale
  initialState: GameState
  finalState: GameState
  startedAt?: string
  completedAt?: string
}): RunSummary {
  const ending = finalState.taleRunState.endingId
    ? tale.endings.find((candidate) => candidate.id === finalState.taleRunState.endingId)
    : undefined
  const cardDiff = diffIds(cardIds(initialState), cardIds(finalState))
  const riskDiff = diffIds(initialState.regionState.activeRisks, finalState.regionState.activeRisks)
  const initialRegionStats = Object.fromEntries(regionStatKeys.map((key) => [key, initialState.regionState[key]]))
  const finalRegionStats = Object.fromEntries(regionStatKeys.map((key) => [key, finalState.regionState[key]]))
  const clockChanges: ClockChange[] = finalState.taleRunState.clocks
    .map((clock) => {
      const before = initialState.taleRunState.clocks.find((item) => item.id === clock.id)?.value ?? 0
      return {
        key: clock.id,
        label: clock.label,
        before,
        after: clock.value,
        delta: clock.value - before,
        max: clock.max,
      }
    })
    .filter((change) => change.delta !== 0)

  return {
    id: `run_${tale.id}_${finalState.traveler.id}_${finalState.taleRunState.selectedChoices.join('_') || 'none'}`,
    taleId: tale.id,
    taleTitle: tale.title,
    seasonId: finalState.seasonState.seasonId,
    regionId: tale.regionId,
    traveler: {
      id: finalState.traveler.id,
      name: finalState.traveler.name,
      pathKey: finalState.traveler.pathKey,
      epithet: finalState.traveler.epithet,
    },
    startedAt,
    completedAt,
    selectedChoices: [...finalState.taleRunState.selectedChoices],
    visitedScenes: [...finalState.taleRunState.visitedScenes],
    appliedChoices: finalState.taleRunState.appliedChoices.map((choice) => ({
      ...choice,
      appliedEffects: choice.appliedEffects.map((effect) => ({ ...effect })),
    })),
    endingId: ending?.id,
    endingTitle: ending?.title,
    resourceChanges: diffNumbers(initialState.traveler.resources, finalState.traveler.resources),
    regionStatChanges: diffNumbers(initialRegionStats, finalRegionStats),
    routeChanges: diffNumbers(initialState.seasonState.routes, finalState.seasonState.routes),
    clockChanges,
    reputationChanges: finalState.traveler.reputation
      .map((entry) => {
        const before = initialState.traveler.reputation.find((item) => item.factionId === entry.factionId)?.value ?? 0
        return {
          key: entry.factionId,
          factionName: entry.factionName,
          before,
          after: entry.value,
          delta: entry.value - before,
        }
      })
      .filter((change) => change.delta !== 0),
    cardsGained: cardDiff.gained,
    cardsLost: cardDiff.lost,
    risksActivated: riskDiff.gained,
    risksResolved: riskDiff.lost,
    flagsSet: [
      ...flagsSet('region', initialState.regionState.flags, finalState.regionState.flags),
      ...flagsSet('season', initialState.seasonState.flags, finalState.seasonState.flags),
      ...flagsSet('tale', initialState.taleRunState.flags, finalState.taleRunState.flags),
    ],
    chronicleEntries: chronicleDiff(initialState.chronicleEntries, finalState.chronicleEntries),
  }
}
