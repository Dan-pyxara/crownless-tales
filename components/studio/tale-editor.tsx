import { PressureClockPanel } from '@/components/game-primitives/pressure-clock-panel'
import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import { ChoiceEditor, EffectBuilder, RequirementBuilder, SceneEditor } from '@/components/studio/builders'
import type { Choice, Effect, Faction, Requirement, Scene, Tale, ValidationIssue } from '@/types/game'
import { Eye, ShieldAlert } from 'lucide-react'
import Link from 'next/link'

export function TaleEditor({
  tale,
  factions,
  scenes,
  choices,
  effects,
  requirements,
  validationIssues = [],
  previewHref,
}: {
  tale: Tale
  factions: Faction[]
  scenes: Scene[]
  choices: Choice[]
  effects: Effect[]
  requirements: Requirement[]
  validationIssues?: ValidationIssue[]
  previewHref?: string
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Tale Editor" title={tale.title} description={tale.pitch} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="space-y-4">
          <Surface className="p-5">
            <div className="grid gap-3 md:grid-cols-2">
              {[
                ['Local Conflict', tale.localConflict],
                ['Political Question', tale.politicalQuestion],
                ['Start Scene', tale.startSceneId],
                ['Endings', tale.endings.map((e) => e.title).join(', ')],
                ['Reads State', tale.reads.join('\n')],
                ['Writes State', tale.writes.join('\n')],
              ].map(([label, value]) => <div key={label} className="rounded-md border border-border/60 bg-background/50 p-3"><p className="text-xs uppercase tracking-[0.18em] text-primary">{label}</p><p className="mt-1 whitespace-pre-line text-sm leading-relaxed">{value}</p></div>)}
            </div>
          </Surface>
          <SceneEditor scenes={scenes} />
          <ChoiceEditor choices={choices} />
          <EffectBuilder effects={effects} />
          <RequirementBuilder requirements={requirements} />
        </section>
        <aside className="space-y-4">
          {previewHref ? (
            <Link href={previewHref} className="flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              <Eye className="size-4" />
              Preview as Player
            </Link>
          ) : null}
          <PressureClockPanel clocks={tale.initialClocks} title="Initial Clocks" />
          <Surface><header className="border-b border-border/60 px-4 py-3 font-serif">Involved Factions</header><div className="grid gap-2 p-4">{factions.map((faction) => <p key={faction.id} className="rounded-md border border-border/60 bg-background/50 p-3 text-sm">{faction.name}</p>)}</div></Surface>
          <Surface>
            <header className="flex items-center gap-2 border-b border-border/60 px-4 py-3 font-serif">
              <ShieldAlert className="size-4 text-primary" />
              Related Validation
            </header>
            <div className="grid gap-2 p-4">
              {validationIssues.length ? validationIssues.map((issue) => (
                <div key={issue.id} className="rounded-md border border-border/60 bg-background/50 p-3">
                  <p className={issue.severity === 'critical' ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}>{issue.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{issue.scope}</p>
                </div>
              )) : <p className="text-sm text-muted-foreground">No related issues in the mock queue.</p>}
            </div>
          </Surface>
        </aside>
      </div>
    </main>
  )
}
