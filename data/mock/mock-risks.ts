import type { Risk } from '@/types/game'

export const mockRisks: Risk[] = [
  {
    id: 'risk_house_suspicion',
    label: 'House Suspicion',
    severity: 'medium',
    description:
      'House Blackfen suspects an outsider walks its tunnels. Push too far and the guards stop asking questions.',
    active: true,
  },
  {
    id: 'risk_mine_collapse',
    label: 'Mine Collapse',
    severity: 'high',
    description: 'The Breathing Mine groans. Every disturbance below brings the roof lower.',
    active: true,
  },
  {
    id: 'risk_bog_stirring',
    label: 'The Bog Stirs',
    severity: 'high',
    description: 'Old water is rising in channels that were dry a generation ago.',
    active: false,
  },
]
