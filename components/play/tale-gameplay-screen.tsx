import { CardTile } from '@/components/game-primitives/card-tile'
import { ChoiceCard } from '@/components/game-primitives/choice-card'
import { PressureClockPanel } from '@/components/game-primitives/pressure-clock-panel'
import { TravelerResourcesPanel } from '@/components/game-primitives/traveler-resources-panel'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import { getSceneImage } from '@/lib/scene-images'
import type { GameplayScreenView } from '@/types/game'
import Link from 'next/link'

export function TaleGameplayScreen({ view }: { view: GameplayScreenView }) {
  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-6 xl:grid-cols-[1fr_340px]">
      <section className="space-y-6">
        <SectionHeading eyebrow={view.regionTitle} title={view.tale.title} description={view.tale.pitch} />
        <Surface className="overflow-hidden">
          <img src={getSceneImage(view.scene.imageKey)} alt="" className="h-72 w-full object-cover" />
          <div className="p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Current Scene</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">{view.scene.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{view.scene.body}</p>
            {view.scene.objective ? (
              <Surface variant="parchment" className="mt-5 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-parchment-muted">Objective</p>
                <p className="mt-1 font-serif text-lg">{view.scene.objective}</p>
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
              Static preview
            </span>
          </div>
          <div className="grid gap-3">
          {view.choices.map((choice, index) => (
            <ChoiceCard key={choice.id} choice={choice} selected={index === 0} disabled={choice.requirements.length > 0} />
          ))}
          </div>
        </Surface>
        <Link className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="/play/result">
          Mock Complete Tale
        </Link>
      </section>
      <aside className="space-y-4">
        <TravelerResourcesPanel resources={view.resources} />
        <PressureClockPanel clocks={view.clocks} />
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-sm font-semibold">Cards, Favours, Secrets</header>
          <div className="grid gap-2 p-3">{view.cards.map((card) => <CardTile key={card.id} card={card} />)}</div>
        </Surface>
      </aside>
    </main>
  )
}
