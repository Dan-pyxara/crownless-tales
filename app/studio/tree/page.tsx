import { ContentTree } from '@/components/studio/content-tree'
import { getMockContentTree } from '@/lib/mock/get-mock-content-tree'

export default function StudioTreePage() {
  return <ContentTree tree={getMockContentTree()} />
}
