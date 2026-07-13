# The Ferryman's Debt Implementation Report

## Scope

Implemented `The Ferryman's Debt` as the third playable Season I Tale using `docs/content/season-i-blackfen/content-conversion-plan.md`, section `Tale III - The Ferryman's Debt`.

The implementation uses the existing deterministic local engine, mock content registry, Tale runner UI, Studio preview, RunSummary builder, and validation tests.

## Content Implemented

- Tale metadata for `tale_ferrymans_debt` / `ferrymans-debt`.
- Exactly three canonical clocks:
  - `standoff_bloodshed`
  - `convoy_suspicion`
  - `river_debt`
- Seven canonical scenes:
  - `scene_chained_ferry`
  - `scene_ferryman_claim`
  - `scene_convoy_tarps`
  - `scene_village_bank`
  - `scene_reedhand_offer`
  - `scene_old_writ`
  - `scene_midstream_judgment`
- MVP choices covering:
  - Blackfen passage
  - village debt and exposure
  - smuggler/private evidence
  - Sunmere custody
  - river/Bog judgment
  - Traveler blackmail
  - catastrophic crossing fire
- MVP cards:
  - `secret_false_toll_charter`
  - `secret_hidden_prisoners`
  - `favour_ferryman_passage`
- MVP endings:
  - `ending_ferry_reopened`
  - `ending_debt_honored`
  - `ending_convoy_exposed`
  - `ending_sunmere_crossing`
  - `ending_river_no_lord`
  - `ending_secret_at_river`
  - `ending_crossing_burns`
- Canonical Chronicle entries for the primary outcomes.
- Player route: `/play/tale/ferrymans-debt`.
- Studio preview: `/studio/preview/the-ferrymans-debt`.
- Studio editor: `/studio/tales/the-ferrymans-debt`.

## Deviations From The Content Conversion Plan

- The current `Tale` type does not include dedicated fields for `seasonId`, `possibleRewards`, `possibleRisks`, or `routeImpacts`; those are represented through existing `regionId`, `reads`, `writes`, cards, endings, and effects.
- Flags use the existing flat flag map and preserve canonical names such as `season.vale_debt_acknowledged` and `region.reedwake_crossing_burned` as string keys.
- Chronicle entries are added through the existing `add_chronicle` effect and included in mock Chronicle data. No new Chronicle model was introduced.
- Reputation effects from the plan are omitted where the current engine does not need them for required playthroughs; route/stat/card/flag consequences carry the MVP state.

## Deferred Expansion Content

Not implemented in this cycle:

- `secret_grain_ledger_fraud`
- `favour_reedhand_path`
- `mark_river_owed`
- `ally_nessa_vale`
- dedicated Grain Given to the Villages ending
- dedicated Ferryman's Favor ending
- fully distinct Smugglers Paid ending
- Edrin death or martyrdom variants
- Season finale content

## Tests Added

- `lib/game/run/__tests__/ferrymans-debt-test-utils.ts`
- `lib/game/run/__tests__/ferrymans-debt-playthroughs.test.ts`
- `lib/game/run/__tests__/ferrymans-debt-run-summary.test.ts`
- `lib/game/validation/__tests__/validate-content-ferrymans-debt.test.ts`

Covered playthroughs:

- Blackfen passage into `ending_ferry_reopened`.
- Debt honored / village exposure into `ending_debt_honored`.
- Sunmere evidence custody into `ending_sunmere_crossing`.

## Validation Results

- `pnpm exec tsc --noEmit`: passed.
- `pnpm test`: passed, 18 test files and 33 tests.
- `pnpm build`: passed, including `/play/tale/ferrymans-debt`, `/studio/preview/the-ferrymans-debt`, and `/studio/tales/the-ferrymans-debt`.

## Next Recommended Cycle

Audit all three playable Tales together as Season I carry-forward content, then prepare the first non-playable finale planning pass for `The Blackfen Claim` without implementing the finale runner yet.
