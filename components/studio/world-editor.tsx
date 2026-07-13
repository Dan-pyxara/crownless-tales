import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { World } from '@/types/game'

export function WorldEditor({ world }: { world: World }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="World Editor" title={world.title} />
      <Surface className="mt-8 p-5">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Title', world.title],
            ['Slug', world.slug],
            ['Description', world.description],
            ['Premise', world.premise],
            ['Tone', world.tone],
            ['Metadata', Object.entries(world.metadata).map(([k, v]) => `${k}: ${v}`).join('\n')],
          ].map(([label, value]) => (
            <label key={label} className="grid gap-2 text-sm md:col-span-2">
              <span className="text-xs uppercase tracking-[0.18em] text-primary">{label}</span>
              <textarea readOnly value={value} className="min-h-20 rounded-md border border-border bg-background/60 p-3 text-foreground" />
            </label>
          ))}
        </div>
      </Surface>
    </main>
  )
}
