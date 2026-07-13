import { Surface } from '@/components/shared/surface'
import type { GameState, RunState, ValidationIssue } from '@/types/game'

export function DebugPanel({
  runState,
  gameState,
  runtimeIssues = [],
}: {
  runState?: RunState
  gameState?: GameState
  runtimeIssues?: ValidationIssue[]
}) {
  const state = gameState?.taleRunState ?? runState
  const resources = gameState?.traveler.resources ?? runState?.resources ?? {}
  const regionStats = gameState
    ? {
        power: gameState.regionState.power,
        people: gameState.regionState.people,
        wealth: gameState.regionState.wealth,
        order: gameState.regionState.order,
        fear: gameState.regionState.fear,
      }
    : runState?.regionStats ?? {}
  const routes = gameState?.seasonState.routes ?? runState?.routes ?? {}
  const flags = {
    ...(runState?.flags ?? {}),
    ...(gameState?.regionState.flags ?? {}),
    ...(gameState?.seasonState.flags ?? {}),
    ...(gameState?.taleRunState.flags ?? {}),
  }

  if (!state) return null

  return (
    <Surface>
      <header className="border-b border-border/60 px-4 py-3 font-serif">Debug Panel</header>
      <div className="grid gap-4 p-4 text-sm">
        {[
          ['Traveler Resources', resources],
          ['Region Stats', regionStats],
          ['Routes', routes],
          ['Flags by Scope', flags],
        ].map(([title, values]) => (
          <div key={title as string}>
            <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">{title as string}</p>
            {Object.entries(values as Record<string, number | boolean>).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b border-border/40 py-1">
                <span>{key}</span>
                <span>{String(value)}</span>
              </div>
            ))}
          </div>
        ))}
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Clocks</p>
          {state.clocks.map((clock) => (
            <div key={clock.id} className="flex justify-between border-b border-border/40 py-1">
              <span>{clock.id}</span>
              <span>{clock.value}/{clock.max}</span>
            </div>
          ))}
        </div>
        {gameState ? (
          <>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Cards</p>
              {[...gameState.traveler.titles, ...gameState.traveler.marks, ...gameState.traveler.secrets, ...gameState.traveler.favours, ...gameState.traveler.items].map((card) => (
                <p key={card.id} className="border-b border-border/40 py-1">{card.id}</p>
              ))}
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Active Risks</p>
              {(gameState.regionState.activeRisks.length ? gameState.regionState.activeRisks : ['none']).map((riskId) => (
                <p key={riskId} className="border-b border-border/40 py-1">{riskId}</p>
              ))}
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Selected Choices</p>
              {(gameState.taleRunState.selectedChoices.length ? gameState.taleRunState.selectedChoices : ['none']).map((choiceId: string) => (
                <p key={choiceId} className="border-b border-border/40 py-1">{choiceId}</p>
              ))}
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Visited Scenes</p>
              {gameState.taleRunState.visitedScenes.map((sceneId) => (
                <p key={sceneId} className="border-b border-border/40 py-1">{sceneId}</p>
              ))}
            </div>
          </>
        ) : null}
        <div><p className="text-xs uppercase tracking-[0.18em] text-primary">Current Scene</p><p className="mt-1 font-serif">{state.currentSceneId}</p></div>
        {gameState?.taleRunState.endingId ? <div><p className="text-xs uppercase tracking-[0.18em] text-primary">Ending</p><p className="mt-1 font-serif">{gameState.taleRunState.endingId}</p></div> : null}
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Runtime Validation</p>
          {(runtimeIssues.length ? runtimeIssues : [{ id: 'runtime_ok', message: 'No runtime issues.', severity: 'info' as const, scope: 'Runtime' }]).map((issue) => (
            <p key={issue.id} className="border-b border-border/40 py-1 text-muted-foreground">{issue.message}</p>
          ))}
        </div>
      </div>
    </Surface>
  )
}
