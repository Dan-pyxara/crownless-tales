import { CardTile } from '@/components/game-primitives/card-tile'
import { TravelerResourcesPanel } from '@/components/game-primitives/traveler-resources-panel'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { Traveler } from '@/types/game'

const resourceLabels: Record<string, string> = {
  influence: 'Influence',
  coin: 'Coin',
  leverage: 'Leverage',
  resolve: 'Resolve',
}

export function TravelerProfileScreen({ traveler }: { traveler: Traveler }) {
  const resources = Object.entries(traveler.resources).map(([key, value]) => ({
    key,
    label: resourceLabels[key] ?? key,
    value,
  }))

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Traveler Profile" title={`${traveler.name} - ${traveler.epithet}`} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-4">
          <TravelerResourcesPanel resources={resources} />
          <Surface>
            <header className="border-b border-border/60 px-4 py-3 font-serif">Reputation</header>
            <div className="divide-y divide-border/60">
              {traveler.reputation.map((rep) => (
                <div key={rep.factionId} className="flex justify-between px-4 py-3 text-sm">
                  <span>{rep.factionName}</span>
                  <span className={rep.value >= 0 ? 'text-accent' : 'text-destructive'}>{rep.value > 0 ? '+' : ''}{rep.value}</span>
                </div>
              ))}
            </div>
          </Surface>
        </aside>
        <section className="grid gap-4 md:grid-cols-2">
          {[
            ['Titles', traveler.titles],
            ['Marks', traveler.marks],
            ['Favours', traveler.favours],
            ['Secrets', traveler.secrets],
            ['Items', traveler.items],
          ].map(([title, cards]) => (
            <Surface key={title as string}>
              <header className="border-b border-border/60 px-4 py-3 font-serif">{title as string}</header>
              <div className="grid gap-2 p-3">{(cards as Traveler['titles']).map((card) => <CardTile key={card.id} card={card} />)}</div>
            </Surface>
          ))}
          <Surface className="md:col-span-2">
            <header className="border-b border-border/60 px-4 py-3 font-serif">Endings Discovered</header>
            <div className="flex flex-wrap gap-2 p-4">{traveler.endingsDiscovered.map((ending) => <span key={ending} className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm text-primary">{ending}</span>)}</div>
          </Surface>
        </section>
      </div>
    </main>
  )
}
