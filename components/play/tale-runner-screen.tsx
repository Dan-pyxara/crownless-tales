'use client'

import { CardTile } from '@/components/game-primitives/card-tile'
import { ChoiceCard } from '@/components/game-primitives/choice-card'
import { PoliticalStatsPanel } from '@/components/game-primitives/political-stats-panel'
import { PressureClockPanel } from '@/components/game-primitives/pressure-clock-panel'
import { TravelerResourcesPanel } from '@/components/game-primitives/traveler-resources-panel'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import { DebugPanel } from '@/components/shared/debug-panel'
import { RunSummaryPanel } from '@/components/play/run-summary-panel'
import { checkRequirements } from '@/lib/game/engine/check-requirements'
import { getChoicesForCurrentScene, getCurrentScene } from '@/lib/game/engine/get-current-scene'
import { resolveEnding } from '@/lib/game/engine/resolve-ending'
import { selectChoice } from '@/lib/game/engine/select-choice'
import { buildRunSummary } from '@/lib/game/run/build-run-summary'
import { formatRequirement } from '@/lib/game/ui/format-requirement'
import { validateRuntimeState } from '@/lib/game/validation/validate-runtime-state'
import { getSceneImage } from '@/lib/scene-images'
import type { Choice, GameCard, GameState, RegionState, Risk, Route, Tale } from '@/types/game'
import Link from 'next/link'
import { useMemo, useState } from 'react'

const resourceLabels: Record<string, string> = {
  influence: 'Influence',
  coin: 'Coin',
  leverage: 'Leverage',
  resolve: 'Resolve',
}

const statLabels: Record<keyof RegionState, string> = {
  power: 'Power',
  people: 'People',
  wealth: 'Wealth',
  order: 'Order',
  fear: 'Fear',
}

function travelerCards(state: GameState) {
  return [
    ...state.traveler.titles,
    ...state.traveler.marks,
    ...state.traveler.secrets,
    ...state.traveler.favours,
    ...state.traveler.items,
  ]
}

function resourceList(state: GameState) {
  return Object.entries(state.traveler.resources).map(([key, value]) => ({
    key,
    label: resourceLabels[key] ?? key,
    value,
  }))
}

function statList(state: GameState) {
  return (['power', 'people', 'wealth', 'order', 'fear'] as const).map((key) => ({
    key,
    label: statLabels[key],
    value: state.regionState[key],
  }))
}

function deltaRows(initial: RegionState, current: GameState['regionState']) {
  return (['power', 'people', 'wealth', 'order', 'fear'] as const).map((key) => ({
    label: statLabels[key],
    delta: current[key] - initial[key],
  }))
}

export function TaleRunnerScreen({
  cardCatalog,
  choices,
  initialRegionState,
  initialState,
  regionTitle,
  risks = [],
  routes = [],
  scenes,
  showDebug = false,
  tale,
}: {
  cardCatalog: GameCard[]
  choices: Choice[]
  initialRegionState: RegionState
  initialState: GameState
  regionTitle: string
  risks?: Risk[]
  routes?: Route[]
  scenes: Parameters<typeof getCurrentScene>[1]
  showDebug?: boolean
  tale: Tale
}) {
  const [state, setState] = useState(initialState)
  const [feedback, setFeedback] = useState<string | null>(null)
  const scene = getCurrentScene(state, scenes)
  const sceneChoices = getChoicesForCurrentScene(state, scenes, choices)
  const runtimeIssues = validateRuntimeState(state, {
    cards: cardCatalog,
    choices,
    regions: [],
    risks,
    routes,
    scenes,
    tales: [tale],
  })
  const ending = state.taleRunState.endingId
    ? resolveEnding(tale, state, state.taleRunState.endingId)
    : undefined
  const gainedCards = useMemo(() => {
    const initialIds = new Set(travelerCards(initialState).map((card) => card.id))
    return travelerCards(state).filter((card) => !initialIds.has(card.id))
  }, [initialState, state])
  const runSummary = ending
    ? buildRunSummary({ tale, initialState, finalState: state })
    : undefined

  const handleSelect = (choice: Choice) => {
    const result = selectChoice(choice, state, tale, { cards: cardCatalog })
    if (!result.accepted) {
      setFeedback(result.reason ?? 'Choice unavailable.')
      return
    }
    setFeedback(null)
    setState(result.state)
  }

  if (ending) {
    return (
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-6 xl:grid-cols-[1fr_340px]">
        <section>
          <Surface className="p-6 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-primary">Tale Completed</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold">{tale.title}</h1>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-muted-foreground">Outcome</p>
            <h2 className="mt-2 font-serif text-3xl text-primary">{ending.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{ending.summary}</p>
            <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              Discovered by 7.2% of travelers
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-5">
              {deltaRows(initialRegionState, state.regionState).map((change) => (
                <div key={change.label} className="rounded-md border border-border/60 bg-background/60 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{change.label}</p>
                  <p className={change.delta >= 0 ? 'font-serif text-2xl text-accent' : 'font-serif text-2xl text-destructive'}>
                    {change.delta > 0 ? '+' : ''}{change.delta}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {gainedCards.length ? gainedCards.map((card) => <CardTile key={card.id} card={card} />) : (
                <p className="rounded-md border border-border/60 bg-background/50 p-3 text-sm text-muted-foreground sm:col-span-3">
                  No cards gained in this route.
                </p>
              )}
            </div>
            <div className="mt-8 flex justify-center gap-3">
              <Link href="/play/season/blackfen" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Return to Map</Link>
              <button type="button" onClick={() => setState(initialState)} className="rounded-md border border-border px-4 py-2 text-sm font-semibold">Replay Tale</button>
            </div>
            {runSummary ? <RunSummaryPanel summary={runSummary} /> : null}
          </Surface>
        </section>
        {showDebug ? <aside><DebugPanel gameState={state} runtimeIssues={runtimeIssues} /></aside> : null}
      </main>
    )
  }

  if (!scene) {
    return <main className="mx-auto max-w-4xl px-4 py-8">Missing current scene.</main>
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-6 xl:grid-cols-[1fr_340px]">
      <section className="space-y-6">
        <SectionHeading eyebrow={regionTitle} title={tale.title} description={tale.pitch} />
        <Surface className="overflow-hidden">
          <img src={getSceneImage(scene.imageKey)} alt="" className="h-72 w-full object-cover" />
          <div className="p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Current Scene</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">{scene.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{scene.body}</p>
            {scene.objective ? (
              <Surface variant="parchment" className="mt-5 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-parchment-muted">Objective</p>
                <p className="mt-1 font-serif text-lg">{scene.objective}</p>
              </Surface>
            ) : null}
          </div>
        </Surface>
        <Surface variant="inset" className="p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-primary">Choices</p>
              <h3 className="font-serif text-xl font-semibold">Decide how this Tale turns</h3>
            </div>
            <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
              Local engine
            </span>
          </div>
          {feedback ? <p className="mb-3 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{feedback}</p> : null}
          <div className="grid gap-3">
            {sceneChoices.map((choice) => {
              const enabled = checkRequirements(choice.requirements, state)
              return (
                <ChoiceCard
                  key={choice.id}
                  choice={choice}
                  disabled={!enabled}
                  disabledReason={!enabled ? choice.requirements.map(formatRequirement).join(' · ') : undefined}
                  selected={state.taleRunState.selectedChoices.includes(choice.id)}
                  onSelect={handleSelect}
                />
              )
            })}
          </div>
        </Surface>
      </section>
      <aside className="space-y-4">
        <TravelerResourcesPanel resources={resourceList(state)} />
        <PressureClockPanel clocks={state.taleRunState.clocks} />
        <PoliticalStatsPanel stats={statList(state)} />
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-sm font-semibold">Cards, Favours, Secrets</header>
          <div className="grid gap-2 p-3">{travelerCards(state).map((card) => <CardTile key={card.id} card={card} />)}</div>
        </Surface>
        {showDebug ? <DebugPanel gameState={state} runtimeIssues={runtimeIssues} /> : null}
      </aside>
    </main>
  )
}
