import { Surface } from '@/components/shared/surface'
import type { RunSummary, ValueChange } from '@/types/game'

function ChangeList({ empty, items }: { empty: string; items: ValueChange[] }) {
  if (!items.length) return <p className="text-sm text-muted-foreground">{empty}</p>
  return (
    <div className="grid gap-1 text-sm">
      {items.map((item) => (
        <div key={item.key} className="flex justify-between gap-3 border-b border-border/40 py-1">
          <span>{item.key}</span>
          <span className={item.delta >= 0 ? 'text-accent' : 'text-destructive'}>
            {item.before} {'->'} {item.after} ({item.delta > 0 ? '+' : ''}{item.delta})
          </span>
        </div>
      ))}
    </div>
  )
}

function IdList({ empty, ids }: { empty: string; ids: string[] }) {
  if (!ids.length) return <p className="text-sm text-muted-foreground">{empty}</p>
  return <div className="flex flex-wrap gap-2">{ids.map((id) => <span key={id} className="rounded-md border border-border/60 bg-background/50 px-2 py-1 text-xs">{id}</span>)}</div>
}

export function RunSummaryPanel({ summary }: { summary: RunSummary }) {
  return (
    <Surface className="mt-8 text-left">
      <header className="border-b border-border/60 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">Run Summary</p>
        <h3 className="mt-1 font-serif text-xl">{summary.taleTitle}</h3>
      </header>
      <div className="grid gap-5 p-4 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-primary">Traveler</p>
          <p className="mt-1 text-sm">{summary.traveler.name} / {summary.traveler.epithet}</p>
          <p className="text-xs text-muted-foreground">Path: {summary.traveler.pathKey}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-primary">Ending</p>
          <p className="mt-1 text-sm">{summary.endingTitle ?? 'No ending resolved'}</p>
          <p className="text-xs text-muted-foreground">{summary.endingId ?? 'pending'}</p>
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Choices Selected</p>
          <IdList ids={summary.selectedChoices} empty="No choices selected." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Visited Scenes</p>
          <IdList ids={summary.visitedScenes} empty="No scenes visited." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Region Changes</p>
          <ChangeList items={summary.regionStatChanges} empty="No region changes." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Resource Changes</p>
          <ChangeList items={summary.resourceChanges} empty="No resource changes." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Route Changes</p>
          <ChangeList items={summary.routeChanges} empty="No route changes." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Clock Changes</p>
          <ChangeList items={summary.clockChanges} empty="No clock changes." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Cards Gained</p>
          <IdList ids={summary.cardsGained} empty="No cards gained." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Cards Lost</p>
          <IdList ids={summary.cardsLost} empty="No cards lost." />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Flags Set</p>
          {summary.flagsSet.length ? (
            <div className="grid gap-1 text-sm">
              {summary.flagsSet.map((flag) => (
                <p key={`${flag.scope}.${flag.key}`} className="border-b border-border/40 py-1">
                  {flag.scope}.{flag.key}: {String(flag.value)}
                </p>
              ))}
            </div>
          ) : <p className="text-sm text-muted-foreground">No flags changed.</p>}
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primary">Chronicle</p>
          {summary.chronicleEntries.length ? summary.chronicleEntries.map((entry) => <p key={entry.id} className="text-sm">{entry.title}</p>) : <p className="text-sm text-muted-foreground">No chronicle entries generated.</p>}
        </div>
      </div>
    </Surface>
  )
}
