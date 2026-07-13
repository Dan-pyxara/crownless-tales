import { describe, expect, it } from 'vitest'
import { playFerrymansDebt } from './ferrymans-debt-test-utils'

describe("The Ferryman's Debt real mock playthroughs", () => {
  it('plays Blackfen passage route', () => {
    const { finalState, summary } = playFerrymansDebt([
      'choice_reedwake_side_with_blackfen',
      'choice_reedwake_accept_manifest',
      'choice_reedwake_promise_grain_share',
      'choice_reedwake_force_passage',
    ])

    expect(finalState.taleRunState.endingId).toBe('ending_ferry_reopened')
    expect(summary.routeChanges.some((change) => change.key === 'blackfen_holds' && change.delta > 0)).toBe(true)
    expect(summary.regionStatChanges.some((change) => change.key === 'order' && change.delta > 0)).toBe(true)
    expect(summary.regionStatChanges.some((change) => change.key === 'power' && change.delta > 0)).toBe(true)
    expect(summary.chronicleEntries.some((entry) => entry.title === 'Blackfen Crosses Reedwake')).toBe(true)
  })

  it('plays debt honored village exposure route', () => {
    const { finalState, summary } = playFerrymansDebt([
      'choice_reedwake_hear_edrin_first',
      'choice_reedwake_demand_public_acknowledgment',
      'choice_reedwake_authenticate_writ',
      'choice_reedwake_honor_debt',
    ])

    expect(finalState.taleRunState.endingId).toBe('ending_debt_honored')
    expect(summary.flagsSet.some((flag) => flag.key === 'tale.reedwake_edrin_heard' && flag.value === true)).toBe(true)
    expect(summary.flagsSet.some((flag) => flag.key === 'season.vale_debt_acknowledged' && flag.value === true)).toBe(true)
    expect(summary.cardsGained).toEqual(expect.arrayContaining(['secret_false_toll_charter', 'favour_ferryman_passage']))
    expect(summary.routeChanges.some((change) => change.key === 'blackfen_reform' && change.delta > 0)).toBe(true)
    expect(summary.chronicleEntries.some((entry) => entry.title === 'The Vale Claim Is Read')).toBe(true)
  })

  it('plays Sunmere evidence route', () => {
    const { finalState, summary } = playFerrymansDebt([
      'choice_reedwake_side_with_blackfen',
      'choice_reedwake_secretly_inspect',
      'choice_reedwake_buy_manifest',
      'choice_reedwake_authenticate_writ',
      'choice_reedwake_give_evidence_sunmere',
    ])

    expect(finalState.taleRunState.endingId).toBe('ending_sunmere_crossing')
    expect(summary.cardsGained).toEqual(expect.arrayContaining(['secret_hidden_prisoners', 'secret_false_toll_charter']))
    expect(summary.flagsSet.some((flag) => flag.key === 'sunmere_has_reedwake_evidence' && flag.value === true)).toBe(true)
    expect(summary.routeChanges.some((change) => change.key === 'sunmere_occupation' && change.delta === 2)).toBe(true)
    expect(summary.chronicleEntries.some((entry) => entry.title === 'White Seals at Reedwake')).toBe(true)
  })
})
