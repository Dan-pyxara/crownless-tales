import { SectionHeading } from '@/components/shared/section-heading'
import { Surface } from '@/components/shared/surface'
import type { ContentTreeNode } from '@/types/game'

function TreeNode({ node, depth = 0 }: { node: ContentTreeNode; depth?: number }) {
  return (
    <li>
      <div className="flex items-center gap-2 rounded-md px-2 py-1.5" style={{ paddingLeft: `${depth * 20 + 8}px` }}>
        <span className="rounded-full border border-primary/40 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-primary">{node.kind}</span>
        <span className="font-serif text-sm">{node.label}</span>
        {node.meta ? <span className="text-xs text-muted-foreground">{node.meta}</span> : null}
      </div>
      {node.children?.length ? <ul>{node.children.map((child) => <TreeNode key={child.id} node={child} depth={depth + 1} />)}</ul> : null}
    </li>
  )
}

export function ContentTree({ tree }: { tree: ContentTreeNode }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <SectionHeading eyebrow="Blueprint / Structure" title="Game > World > Season > Region > Tale > Scene > Choice > Effect" />
      <Surface className="mt-8 p-3">
        <ul><TreeNode node={tree} /></ul>
      </Surface>
    </main>
  )
}
