import { ChoiceCard } from '@/components/game-primitives/choice-card'
import { EffectPill } from '@/components/game-primitives/effect-pill'
import { RequirementPill } from '@/components/game-primitives/requirement-pill'
import { Surface } from '@/components/shared/surface'
import type { Choice, Effect, Requirement, Scene } from '@/types/game'

export function SceneEditor({ scenes }: { scenes: Scene[] }) {
  return <Surface><header className="border-b border-border/60 px-4 py-3 font-serif">Scene Editor</header><div className="grid gap-2 p-4">{scenes.map((scene) => <div key={scene.id} className="rounded-md border border-border/60 bg-background/50 p-3"><p className="font-serif">{scene.title}</p><p className="text-xs text-muted-foreground">{scene.id}</p></div>)}</div></Surface>
}

export function ChoiceEditor({ choices }: { choices: Choice[] }) {
  return <Surface><header className="border-b border-border/60 px-4 py-3 font-serif">Choice Editor</header><div className="grid gap-3 p-4">{choices.slice(0, 3).map((choice) => <ChoiceCard key={choice.id} choice={choice} />)}</div></Surface>
}

export function EffectBuilder({ effects }: { effects: Effect[] }) {
  return <Surface><header className="border-b border-border/60 px-4 py-3 font-serif">Effect Builder</header><div className="flex flex-wrap gap-2 p-4">{effects.map((effect) => <EffectPill key={effect.id} effect={effect} revealHidden />)}</div></Surface>
}

export function RequirementBuilder({ requirements }: { requirements: Requirement[] }) {
  return <Surface><header className="border-b border-border/60 px-4 py-3 font-serif">Requirement Builder</header><div className="flex flex-wrap gap-2 p-4">{requirements.map((requirement) => <RequirementPill key={requirement.id} requirement={requirement} />)}</div></Surface>
}
