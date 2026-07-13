'use client'

import { TravelerResourcesPanel } from '@/components/game-primitives/traveler-resources-panel'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { TravelerPath, TravelerPathKey } from '@/types/game'
import { CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

const labels: Record<string, string> = {
  influence: 'Influence',
  coin: 'Coin',
  leverage: 'Leverage',
  resolve: 'Resolve',
}

export function ChooseTravelerPathClient({
  paths,
  selectedKey = 'spy',
}: {
  paths: TravelerPath[]
  selectedKey?: TravelerPathKey
}) {
  const [currentKey, setCurrentKey] = useState<TravelerPathKey>(selectedKey)
  const selectedPath = useMemo(
    () => paths.find((path) => path.key === currentKey) ?? paths[0],
    [currentKey, paths],
  )

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <SectionHeading
        eyebrow="Traveler Path"
        title="Choose a Traveler Path"
        description="Each path changes the pressure points you can lean on, but every route still leaves a cost somewhere in the realm."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {paths.map((path) => {
          const selected = path.key === currentKey
          return (
            <button key={path.key} type="button" onClick={() => setCurrentKey(path.key)} className="text-left">
              <Surface className={selected ? 'h-full border-primary/70 bg-primary/10' : 'h-full hover:border-primary/40'}>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif text-xl font-semibold">{path.name}</h2>
                    {selected ? <CheckCircle2 className="size-5 text-primary" /> : null}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{path.description}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.18em] text-primary">Style</p>
                  <p className="mt-1 text-sm leading-relaxed">{path.playStyle}</p>
                </div>
                <TravelerResourcesPanel
                  title=""
                  resources={Object.entries(path.startingResources).map(([key, value]) => ({
                    key,
                    label: labels[key] ?? key,
                    value: value ?? 0,
                  }))}
                />
              </Surface>
            </button>
          )
        })}
      </div>
      <Surface className="mt-6 p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-primary">Selected Path</p>
        <h3 className="mt-2 font-serif text-2xl">{selectedPath.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{selectedPath.playStyle}</p>
      </Surface>
      <Link className="mt-8 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href={`/play/season/blackfen?path=${currentKey}`}>
        Start with this Path
      </Link>
    </main>
  )
}
