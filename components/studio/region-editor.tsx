import { FactionStatusPanel } from '@/components/game-primitives/faction-status-panel'
import { PoliticalStatsPanel } from '@/components/game-primitives/political-stats-panel'
import { RiskCard } from '@/components/game-primitives/risk-card'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { RegionScreenView } from '@/types/game'

export function RegionEditor({ view }: { view: RegionScreenView }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Region Editor" title={view.region.title} description={`Map asset: ${view.region.mapAsset}`} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <Surface className="overflow-hidden">
          <img src="/images/region-blackfen.png" alt="" className="h-80 w-full object-cover" />
          <div className="p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-primary">Available Tales</p>
            <div className="mt-3 grid gap-2 md:grid-cols-2">{view.tales.map((tale) => <div key={tale.id} className="rounded-md border border-border/60 bg-background/50 p-3 font-serif">{tale.title}</div>)}</div>
          </div>
        </Surface>
        <aside className="space-y-4">
          <PoliticalStatsPanel stats={view.region.stats} title="Initial Stats" />
          <FactionStatusPanel factions={view.factions} controlFactionId={view.region.controlFactionId} title="Active Factions" />
          <Surface><div className="grid gap-2 p-3">{view.risks.map((risk) => <RiskCard key={risk.id} risk={risk} />)}</div></Surface>
        </aside>
      </div>
    </main>
  )
}
