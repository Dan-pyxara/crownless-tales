import { TaleGameplayScreen } from '@/components/play/tale-gameplay-screen'
import { DebugPanel } from '@/components/studio/debug-panel'
import type { GameplayScreenView, RunState } from '@/types/game'

export function PreviewAsPlayer({ view, runState }: { view: GameplayScreenView; runState: RunState }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div className="min-w-0"><TaleGameplayScreen view={view} /></div>
      <aside className="px-4 pb-8 md:px-6 xl:pr-6 xl:pt-8"><DebugPanel runState={runState} /></aside>
    </div>
  )
}
