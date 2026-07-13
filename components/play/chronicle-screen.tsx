import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { ChronicleEntry } from '@/types/game'

export function ChronicleScreen({ entries }: { entries: ChronicleEntry[] }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Chronicle" title="Consequences in the realm" description="Mock timeline entries showing how Tales echo through the world." />
      <div className="mt-8 space-y-4">
        {entries.map((entry) => (
          <Surface key={entry.id} className="p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">{entry.season}{entry.taleTitle ? ` / ${entry.taleTitle}` : ''}</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold">{entry.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{entry.body}</p>
          </Surface>
        ))}
      </div>
    </main>
  )
}
