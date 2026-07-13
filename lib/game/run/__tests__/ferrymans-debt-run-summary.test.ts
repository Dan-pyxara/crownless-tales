import { describe, expect, it } from 'vitest'
import { playFerrymansDebt } from './ferrymans-debt-test-utils'

describe("Ferryman's Debt RunSummary", () => {
  it('serializes and preserves Ferryman fields', () => {
    const { summary } = playFerrymansDebt([
      'choice_reedwake_hear_edrin_first',
      'choice_reedwake_demand_public_acknowledgment',
      'choice_reedwake_authenticate_writ',
      'choice_reedwake_honor_debt',
    ])
    const parsed = JSON.parse(JSON.stringify(summary))

    expect(parsed.taleId).toBe('tale_ferrymans_debt')
    expect(parsed.selectedChoices).toEqual([
      'choice_reedwake_hear_edrin_first',
      'choice_reedwake_demand_public_acknowledgment',
      'choice_reedwake_authenticate_writ',
      'choice_reedwake_honor_debt',
    ])
    expect(parsed.appliedChoices).toHaveLength(4)
    expect(parsed.endingId).toBe('ending_debt_honored')
    expect(parsed.cardsGained).toContain('secret_false_toll_charter')
    expect(parsed.chronicleEntries.some((entry: { title: string }) => entry.title === 'The Vale Claim Is Read')).toBe(true)
  })
})
