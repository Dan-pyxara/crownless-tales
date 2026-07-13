import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { StudioCounts } from '@/types/game'
import { BookOpenCheck, GitBranch, ShieldAlert } from 'lucide-react'
import Link from 'next/link'

export function StudioDashboard({ counts, summary }: { counts: StudioCounts; summary: string[] }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Creator Studio" title="Editorial control room" description="Static authoring surfaces for content structure, validation, and player-preview review." />
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(counts).map(([key, value]) => (
          <Surface key={key} className="p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{key}</p>
            <p className="mt-2 font-serif text-4xl text-primary">{value}</p>
          </Surface>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-lg">Validation Summary</header>
          <div className="grid gap-2 p-4">{summary.map((item) => <p key={item} className="rounded-md border border-border/60 bg-background/50 p-3 text-sm">{item}</p>)}</div>
        </Surface>
        <Surface>
          <header className="border-b border-border/60 px-4 py-3 font-serif text-lg">Editorial Flow</header>
          <div className="grid gap-2 p-4">
            {[
              ['/studio/tree', 'Blueprint / Structure', GitBranch],
              ['/studio/tales/the-breathing-mine', 'Tale Editor', BookOpenCheck],
              ['/studio/tales/the-hollow-well', 'Hollow Well Editor', BookOpenCheck],
              ['/studio/tales/the-ferrymans-debt', 'Ferryman Editor', BookOpenCheck],
              ['/studio/validation', 'Validation Queue', ShieldAlert],
              ['/studio/preview/the-breathing-mine', 'Preview as Player', BookOpenCheck],
              ['/studio/preview/the-hollow-well', 'Hollow Well Preview', BookOpenCheck],
              ['/studio/preview/the-ferrymans-debt', 'Ferryman Preview', BookOpenCheck],
            ].map(([href, label, Icon]) => {
              const FlowIcon = Icon as typeof BookOpenCheck
              return (
                <Link key={href as string} href={href as string} className="flex items-center gap-3 rounded-md border border-border/60 bg-background/50 p-3 text-sm hover:border-primary/50">
                  <FlowIcon className="size-4 text-primary" />
                  {label as string}
                </Link>
              )
            })}
          </div>
        </Surface>
      </div>
    </main>
  )
}
