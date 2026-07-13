import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { ValidationIssue } from '@/types/game'

interface ValidationSection {
  title: string
  issues: ValidationIssue[]
}

function SeverityColumns({ issues }: { issues: ValidationIssue[] }) {
  const critical = issues.filter((issue) => issue.severity === 'critical')
  const warnings = issues.filter((issue) => issue.severity === 'warning')
  const suggestions = issues.filter((issue) => issue.severity === 'info')
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {[
        ['Critical', critical, 'border-destructive/60 text-destructive'],
        ['Warnings', warnings, 'border-primary/60 text-primary'],
        ['Info', suggestions, 'border-accent/60 text-accent-foreground'],
      ].map(([title, list, tone]) => (
        <Surface key={title as string}>
          <header className={`border-b px-4 py-3 font-serif ${tone as string}`}>{title as string}</header>
          <div className="grid gap-2 p-4">
            {(list as ValidationIssue[]).length ? (list as ValidationIssue[]).map((issue) => (
              <div key={issue.id} className="rounded-md border border-border/60 bg-background/50 p-3">
                <p className="text-sm">{issue.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{issue.scope}</p>
              </div>
            )) : <p className="text-sm text-muted-foreground">No issues.</p>}
          </div>
        </Surface>
      ))}
    </div>
  )
}

export function ValidationPanel({
  issues,
  sections,
}: {
  issues?: ValidationIssue[]
  sections?: ValidationSection[]
}) {
  const renderedSections = sections ?? [{ title: 'Content issues', issues: issues ?? [] }]
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Validation" title="QA validation queues" />
      <div className="mt-8 space-y-8">
        {renderedSections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="font-serif text-2xl">{section.title}</h2>
            <SeverityColumns issues={section.issues} />
          </section>
        ))}
      </div>
    </main>
  )
}
