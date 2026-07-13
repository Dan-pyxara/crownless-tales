import { RouteMeter } from '@/components/game-primitives/route-meter'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { Route, Season } from '@/types/game'

export function SeasonEditor({ season, routes }: { season: Season; routes: Route[] }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Season Editor" title={season.title} description={season.subtitle} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Surface className="p-5">
          <div className="grid gap-4">
            {[
              ['Political Question', season.politicalQuestion],
              ['Main House', season.mainHouseId],
              ['Region', season.regionId],
              ['Finale', season.finaleTaleId],
              ['Possible Endings', season.endings.join(', ')],
              ['Visual Theme', season.visualTheme],
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-border/60 bg-background/50 p-3">
                <p className="text-xs uppercase tracking-[0.18em] text-primary">{label}</p>
                <p className="mt-1 text-sm leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </Surface>
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif">Routes</header>
          <div className="grid gap-4 p-4">{routes.map((route) => <RouteMeter key={route.id} route={route} />)}</div>
        </Surface>
      </div>
    </main>
  )
}
