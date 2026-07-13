import type { StudioCounts, ValidationIssue } from '@/types/game'

export const mockStudioCounts: StudioCounts = {
  worlds: 1,
  seasons: 1,
  regions: 1,
  tales: 4,
  scenes: 27,
  choices: 118,
  effects: 326,
}

export const mockValidationIssues: ValidationIssue[] = [
  {
    id: 'val_no_fallback',
    severity: 'critical',
    message: 'Tale "The Ferryman’s Debt" needs route-specific endings before finale balancing.',
    scope: 'Tale · The Ferryman’s Debt',
  },
  {
    id: 'val_missing_scene',
    severity: 'critical',
    message: 'Choice "Expose the Pact" points to missing scene "public_square".',
    scope: 'Choice · Expose the Pact',
  },
  {
    id: 'val_dead_scene',
    severity: 'critical',
    message: 'Choice "Open the Strongbox" can spike Mine Collapse by 2 without a preview warning.',
    scope: 'Choice · Open the Strongbox',
  },
  {
    id: 'val_unreachable_ending',
    severity: 'critical',
    message: 'Ending "Blackfen Reform" may be unreachable.',
    scope: 'Ending · Blackfen Reform',
  },
  {
    id: 'val_card_no_usage',
    severity: 'warning',
    message: 'Card "Black Coin" has no future usage.',
    scope: 'Card · Black Coin',
  },
  {
    id: 'val_route_never',
    severity: 'warning',
    message: 'Route "Bog Wakes" is never increased by any choice.',
    scope: 'Route · Bog Wakes',
  },
  {
    id: 'val_no_incoming',
    severity: 'warning',
    message: 'Scene "Lower Tunnel" has multiple route-defining endings clustered too closely.',
    scope: 'Scene · Lower Tunnel',
  },
  {
    id: 'val_no_visible_effect',
    severity: 'warning',
    message: 'Choice "Threaten the Foreman" has no visible effect.',
    scope: 'Choice · Threaten the Foreman',
  },
  {
    id: 'val_no_write',
    severity: 'warning',
    message: 'Tale "The Hollow Well" writes state but does not currently affect finale unlocks.',
    scope: 'Tale · The Hollow Well',
  },
  {
    id: 'val_preview_tone',
    severity: 'info',
    message: 'Preview copy should distinguish visible effects from hidden consequences.',
    scope: 'Preview · The Breathing Mine',
  },
  {
    id: 'val_editor_grouping',
    severity: 'info',
    message: 'Group late-game endings by route before the finale authoring pass.',
    scope: 'Season · The Blackfen Claim',
  },
]

/** Short summary shown on the Studio Dashboard. */
export const mockValidationSummary = [
  '2 Choices without visible effect',
  '1 Tale without fallback ending',
  '3 Cards without usage',
]
