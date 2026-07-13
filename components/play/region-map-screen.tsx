import { FactionStatusPanel } from '@/components/game-primitives/faction-status-panel'
import { PoliticalStatsPanel } from '@/components/game-primitives/political-stats-panel'
import { RiskCard } from '@/components/game-primitives/risk-card'
import { RouteMeter } from '@/components/game-primitives/route-meter'
import { StatusBadge } from '@/components/game-primitives/status-badge'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { RegionScreenView, TravelerPathKey } from '@/types/game'
import { Lock, MapPin } from 'lucide-react'
import Link from 'next/link'

export function RegionMapScreen({ view, pathKey }: { view: RegionScreenView; pathKey?: TravelerPathKey }) {
  const taleHref = (slug: string) => `/play/tale/${slug}${pathKey ? `?path=${pathKey}` : ''}`
  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:px-6 xl:grid-cols-[1fr_340px]">
      <section className="space-y-6">
        <SectionHeading eyebrow="Region Map" title={view.region.title} description="Season I: The Blackfen Claim" />
        <Surface className="relative min-h-[520px] overflow-hidden">
          <img src="/images/region-blackfen.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/20 to-background/75" />
          {view.tales.map((tale) => (
            <Link
              key={tale.id}
              href={tale.locked ? `/play/season/blackfen${pathKey ? `?path=${pathKey}` : ''}` : taleHref(tale.slug)}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${tale.map?.x ?? 50}%`, top: `${tale.map?.y ?? 50}%` }}
            >
              <span className={tale.locked ? 'flex items-center gap-2 rounded-md border border-muted bg-background/85 px-3 py-2 text-sm text-muted-foreground shadow-lg' : 'flex items-center gap-2 rounded-md border border-primary/50 bg-background/90 px-3 py-2 text-sm shadow-lg hover:border-primary'}>
                {tale.locked ? <Lock className="size-4 text-muted-foreground" /> : <MapPin className="size-4 text-primary" />}
                {tale.title}
              </span>
            </Link>
          ))}
        </Surface>
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-lg">Available Tales</header>
          <div className="grid gap-3 p-4 md:grid-cols-2">
            {view.tales.map((tale) => (
              <Link key={tale.id} href={tale.locked ? `/play/season/blackfen${pathKey ? `?path=${pathKey}` : ''}` : taleHref(tale.slug)} className={tale.locked ? 'rounded-md border border-border/60 bg-background/40 p-3 opacity-70' : 'rounded-md border border-border/60 bg-background/60 p-3 hover:border-primary/50'}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-base">{tale.title}</h3>
                  <StatusBadge tone={tale.locked ? 'muted' : 'swamp'}>{tale.locked ? 'Locked' : 'Available'}</StatusBadge>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tale.pitch}</p>
              </Link>
            ))}
          </div>
        </Surface>
      </section>
      <aside className="space-y-4">
        <PoliticalStatsPanel stats={view.region.stats} />
        <FactionStatusPanel factions={view.factions} controlFactionId={view.region.controlFactionId} />
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-sm font-semibold">Active Risks</header>
          <div className="grid gap-2 p-3">{view.risks.map((risk) => <RiskCard key={risk.id} risk={risk} />)}</div>
        </Surface>
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-sm font-semibold">Routes</header>
          <div className="grid gap-4 p-4">{view.routes.slice(0, 3).map((route) => <RouteMeter key={route.id} route={route} />)}</div>
        </Surface>
      </aside>
    </main>
  )
}
