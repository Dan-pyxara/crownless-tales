import { CardTile } from '@/components/game-primitives/card-tile'
import { RunSummaryPanel } from '@/components/play/run-summary-panel'
import { Surface } from '@/components/shared/surface'
import type { RunSummary, TaleResult } from '@/types/game'
import { Share2 } from 'lucide-react'
import Link from 'next/link'

export function TaleResultScreen({ result, runSummary }: { result: TaleResult; runSummary?: RunSummary }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <Surface className="p-6 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-primary">Tale Completed</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold">{result.taleTitle}</h1>
        <p className="mt-6 text-sm uppercase tracking-[0.2em] text-muted-foreground">Outcome</p>
        <h2 className="mt-2 font-serif text-3xl text-primary">{result.endingTitle}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{result.narration}</p>
        <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          Discovered by {result.rarityPercent}% of travelers
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-4">
          {result.regionChanges.map((change) => (
            <div key={change.label} className="rounded-md border border-border/60 bg-background/60 p-3">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{change.label}</p>
              <p className={change.delta > 0 ? 'font-serif text-2xl text-accent' : 'font-serif text-2xl text-destructive'}>
                {change.delta > 0 ? '+' : ''}{change.delta}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {result.gainedCards.map((card) => <CardTile key={card.id} card={card} />)}
        </div>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/play/season/blackfen" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Return to Map</Link>
          <button className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-semibold"><Share2 className="size-4" /> Share Result</button>
        </div>
      </Surface>
      {runSummary ? <RunSummaryPanel summary={runSummary} /> : null}
    </main>
  )
}
