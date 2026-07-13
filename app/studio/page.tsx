import { StudioDashboard } from '@/components/studio/studio-dashboard'
import { mockStudioCounts, mockValidationSummary } from '@/data/mock'

export default function StudioPage() {
  return <StudioDashboard counts={mockStudioCounts} summary={mockValidationSummary} />
}
