# Existing Tales Alignment Report

## Scope

This audit compares the two playable MVP Tales against `content-conversion-plan.md`:

- `The Breathing Mine`
- `The Hollow Well`

No Supabase, auth, backend, API routes, server actions, localStorage, cookies, CMS, agents, random/chance, finale, or second new playable Tale were added.

## The Breathing Mine

### Aligned

- Added the MVP carry-forward cards:
  - `secret_chapel_register`
  - `secret_erased_shift_rolls`
  - existing `mark_mine_touched` retained
- Replaced prototype-only endings with plan-aligned endings:
  - `ending_mine_reopened`
  - `ending_miners_take_control`
  - `ending_secret_sold_sunmere`
  - `ending_mine_answers`
  - `ending_last_torch_thief`
  - `ending_mine_sealed`
- Added playable routes for:
  - controlled reopening through copied shift rolls;
  - worker truth through public naming of erased labor;
  - ancient/private evidence through the Chapel Register;
  - Bog pressure through the mine answering.
- Expanded Tale writes to include all Season routes used by the plan:
  - `blackfen_holds`
  - `blackfen_reform`
  - `free_marches`
  - `sunmere_occupation`
  - `bog_wakes`
  - `traveler_blackmail`
- Added canonical Chronicle entries for the six Breathing Mine outcomes.

### Deferred

- Scene IDs remain the prototype IDs:
  - `scene_the_foreman`
  - `scene_locked_room`
  - `scene_lower_tunnel`
  - `scene_collapsed_shaft`
- These currently map to the plan scenes rather than replacing them:
  - `scene_the_foreman` approximates `scene_mine_yard`
  - `scene_locked_room` approximates `scene_counting_house`
  - `scene_lower_tunnel` approximates `scene_lower_chapel` and part of `scene_final_escape`
  - `scene_collapsed_shaft` approximates a narrow fallback escape
- Full scene-ID migration is intentionally deferred because it touches route URLs, editor previews, and existing test fixtures without changing the engine boundary.

## The Hollow Well

### Aligned

- Added the MVP carry-forward cards:
  - `secret_hollow_roll`
  - `secret_living_missing`
  - `mark_name_bound`
- Kept existing playable endings and added missing plan outcomes:
  - `ending_children_spared`
  - `ending_keeper_of_names`
- Updated public naming to carry `secret_hollow_roll`.
- Updated child questioning to discover `secret_living_missing`.
- Updated the Bog route to grant `mark_name_bound`.
- Updated private-name leverage to resolve as `ending_keeper_of_names`.
- Added a child-protection route resolving as `ending_children_spared`.
- Added canonical Chronicle entries for the Hollow Well outcomes.

### Deferred

- Scene IDs remain the prototype IDs:
  - `scene_well_square`
  - `scene_lower_bucket`
  - `scene_blackfen_bailiff`
  - `scene_names_in_stone`
  - `scene_public_gathering`
- These currently map to the plan scenes rather than replacing them:
  - `scene_well_square` approximates `scene_dry_well`
  - `scene_blackfen_bailiff` approximates `scene_sealing_order`
  - `scene_lower_bucket` and `scene_names_in_stone` approximate `scene_children_room`
  - `scene_public_gathering` approximates `scene_final_naming`
- A separate `scene_sunmere_offer` is still deferred; Sunmere custody remains reachable through existing naming choices.

## Validation Notes

- The engine remains local and deterministic.
- Content effects remain data-only and do not introduce storage logic.
- Chronicle entries are represented through existing `add_chronicle` effects and mock Chronicle records.
- The implementation keeps the existing UI and engine shape while making the playable routes carry the plan’s required evidence, flags, routes, and endings.
