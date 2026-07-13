# Crownless Tales — Season I Content Conversion Plan

## The Blackfen Claim

This document converts the approved narrative foundation for **Season I: The Blackfen Claim** into a controlled, implementation-ready MVP content plan.

It is the bridge between:

```txt
Narrative Foundation
↓
Playable Tale Spec
↓
Mock data / content implementation
↓
Tests / validation
```

This document is not the narrative foundation itself. It does not reproduce every narrative possibility, write final scenes in full prose, define code, alter the narrative engine, or prescribe backend persistence.

Its purpose is to curate the approved material into stable content contracts that can be implemented, validated, tested, and later expanded without creating uncontrolled branching or state explosion.

---

## 1. Conversion Principles

### 1.1 Curate rather than reproduce

The approved narrative foundation contains more possibilities than the MVP should implement.

Each Tale must therefore be divided into:

```txt
MVP Content
Expansion Content
```

MVP content must prove the political narrative loop with controlled scope. Strong narrative ideas that are not necessary for the first playable Season should remain documented as expansion material rather than being discarded or prematurely implemented.

### 1.2 Every Tale must alter world state

Every regular Tale must:

- read relevant Traveler, region, faction, or Season state;
- apply pressure through exactly three canonical clocks;
- change at least one canonical Season route;
- create or modify meaningful flags;
- produce a politically distinct ending;
- generate one Chronicle entry;
- carry evidence, reputation, cards, or consequences into the finale.

A Tale that produces only self-contained scene variation is incomplete.

### 1.3 Major choices must redistribute power

Every major choice must answer:

```txt
Who benefits?
Who suffers?
What truth is preserved or buried?
What state changes?
What future consequence is created?
```

Choices must not function as interchangeable dialogue tones.

### 1.4 Effects must remain controlled

An important choice should normally apply no more than:

```txt
2–4 numeric effects
1–2 flags
0–1 meaningful card, reward, or loss
0–1 strong route impact
```

Navigation-only and investigative choices may apply fewer effects.

### 1.5 Every ending must create consequence

Every MVP ending must:

- represent a recognizable political outcome;
- alter routes, region stats, reputation, cards, or flags;
- create a Chronicle entry;
- feed the finale directly or indirectly;
- distinguish public belief from underlying reality.

### 1.6 Every regular Tale must feed the finale

The finale must not reread every local decision.

Each regular Tale should provide a compressed carry-forward package composed of:

- one completed Tale ending;
- two to four Season-relevant flags;
- zero to three relevant cards;
- accumulated route values;
- relevant faction reputation;
- altered region stats.

### 1.7 Routes represent political momentum

Routes are not literal branches. They summarize the political direction created by choices across multiple Tales.

Season I uses exactly these MVP routes:

```txt
blackfen_holds
blackfen_reform
free_marches
sunmere_occupation
bog_wakes
traveler_blackmail
```

No additional MVP routes should be introduced.

### 1.8 Flags record facts, not interpretations

Flags should describe stable events or conditions.

Preferred:

```txt
season.vale_debt_acknowledged
season.hollow_names_public
region.reedwake_crossing_burned
```

Avoid:

```txt
season.blackfen_is_bad
season.people_are_angry
season.traveler_did_the_right_thing
```

Interpretive political momentum belongs in routes, reputation, region stats, and endings.

### 1.9 Cards must remain useful

Every implemented card must do at least one of the following:

- unlock a later choice;
- modify the finale;
- represent political leverage;
- provide a future favour or protected passage;
- mark the Traveler’s identity;
- support a Chronicle or collection outcome.

Cards with no planned future read should remain Expansion Content.

### 1.10 Avoid state explosion

The MVP must not attempt to preserve every line of testimony, every named prisoner, every variant of evidence, or every character reaction as unique state.

Where several narrative details serve the same later purpose, they should be compressed into one stable flag or card.

Example:

```txt
secret_hidden_prisoners
```

should represent possession of decisive evidence that the convoy carried unlawful captives. It should not be split into separate cards for every possible captive identity in the MVP.

### 1.11 The factions must remain morally complex

House Blackfen must not be reduced to pure evil. Its authority is exploitative, but regional production, grain movement, and stability genuinely depend on parts of its system.

House Sunmere must not be reduced to pure good. It preserves truth and protects witnesses while converting both into legal and territorial leverage.

The Free Villages must not function as a unified moral bloc. Their members disagree about hunger, rebellion, testimony, compromise, and risk.

The Blackfen Smugglers must remain both predatory and essential.

The Bog must remain memory, obligation, and ancient pressure rather than becoming a conventional monster faction.

### 1.12 The Traveler is not a chosen ruler

The Traveler may become witness, negotiator, broker, threat, opportunist, scapegoat, or keeper of secrets.

The Traveler may influence who rules, but must not become a crowned monarch or prophetic savior.

---

## 2. Canonical Season Routes

| Route ID | Label | Political meaning | Increased by | Finale interpretation |
|---|---|---|---|---|
| `blackfen_holds` | Blackfen Holds | House Blackfen preserves practical authority through control, containment, production, roads, and managed truth. | Reopening infrastructure under House authority, suppressing scandal, protecting convoys, prioritizing order and winter logistics. | Supports a conservative Blackfen settlement when Blackfen still has sufficient Power and Order. |
| `blackfen_reform` | Blackfen Reform | House Blackfen survives by admitting limited guilt, sharing authority, restoring records, and accepting binding concessions. | Worker oversight, public acknowledgment of debts, protected testimony, revised toll rights, negotiated concessions. | Supports reform when Blackfen authority remains functional but evidence and village pressure make unchanged rule impossible. |
| `free_marches` | Free Marches | Villages, workers, ferrymen, and local communities gain autonomous political control. | Public naming, worker control, convoy exposure, village inspection rights, redistribution, resistance to House authority. | Supports chartered autonomy when People is strong and Blackfen Power is weakened or constrained. |
| `sunmere_occupation` | Sunmere Occupation | House Sunmere gains legal, moral, and administrative grounds to intervene in the Marches. | Giving certified evidence to Sunmere, accepting Sunmere protection, exposing Blackfen through Sunmere custody, supporting arbitration. | Supports occupation or formal protectorate when Sunmere possesses enough evidence and Blackfen legitimacy is damaged. |
| `bog_wakes` | Bog Wakes | Ancient oaths, erased names, drowned claims, and broken bargains become active political forces. | Speaking names, honoring old rites, preserving ancient registers, invoking the river or well, accepting supernatural marks. | Supports an ending in which human political claims are subordinated to remembered obligations and ancient enforcement. |
| `traveler_blackmail` | Traveler Blackmail | The Traveler privately accumulates secrets, favours, writs, and evidence while preventing public resolution. | Keeping evidence private, selling partial truth, retaining ledgers, suppressing proof in exchange for leverage, using smugglers. | Supports a Traveler-controlled secret settlement when the Traveler holds several decisive cards and public routes remain divided. |

### Route discipline

- A single choice should normally increase no more than one route strongly.
- Minor route movement is acceptable when a choice has mixed consequences, but major choices should remain politically legible.
- Routes are clamped to the engine’s canonical `0–5` range.
- Regular Tale endings should normally add `+1` or `+2` to one primary route.
- The finale should evaluate route values in combination with evidence, flags, region stats, reputation, and previous endings.
- A route value alone should not automatically guarantee a Season ending.

---

## 3. Canonical Resources, Stats, Choice Types, and Effect Types

### 3.1 Traveler resources

Season I uses only:

```txt
Influence
Coin
Leverage
Resolve
```

| Resource | Season I use |
|---|---|
| `influence` | Public persuasion, mediation, controlled testimony, negotiated concessions. |
| `coin` | Payment, compensation, bribery, buying access, purchasing smuggler cooperation. |
| `leverage` | Threatening exposure, using ledgers, charters, prisoner evidence, names, or private obligations. |
| `resolve` | Defying armed authority, protecting vulnerable witnesses, entering dangerous locations, resisting pressure. |

No Tale may introduce an additional primary resource.

### 3.2 Region stats

Season I uses only:

```txt
Power
People
Wealth
Order
Fear
```

| Stat | Season I interpretation |
|---|---|
| `power` | Effective strength and reach of dominant authority, initially House Blackfen. |
| `people` | Public confidence, collective organization, and local legitimacy. |
| `wealth` | Productive capacity, grain access, trade, mine output, and stored resources. |
| `order` | Predictability, road control, public safety, and institutional continuity. |
| `fear` | Oppression, trauma, panic, supernatural dread, and anticipated reprisal. |

All region stat changes must remain within `0–5`.

### 3.3 Choice types

Season I uses only:

```txt
influence
coin
leverage
resolve
favour
secret
item
risk
realm_shift
neutral
```

| Type | Use |
|---|---|
| `influence` | Negotiate, persuade, address crowds, broker settlements. |
| `coin` | Pay, compensate, bribe, purchase movement or silence. |
| `leverage` | Threaten, pressure, expose evidence, force concessions. |
| `resolve` | Protect, resist, confront, endure, force action under danger. |
| `favour` | Invoke a previously earned political or personal obligation. |
| `secret` | Reveal, trade, use, or threaten to reveal hidden evidence. |
| `item` | Use a physical document or object where treated as an item rather than secret. |
| `risk` | Take a dangerous action with uncertain access but deterministic consequences. |
| `realm_shift` | Make a major political decision that changes authority or regional direction. |
| `neutral` | Investigate, ask, navigate, observe, or perform minor non-political actions. |

### 3.4 Effect types

Season I uses only:

```txt
resource_add
region_stat_add
reputation_add
clock_add
route_add
set_flag
add_card
remove_card
unlock_tale
activate_risk
resolve_risk
add_chronicle
```

| Effect type | Season I use |
|---|---|
| `resource_add` | Spend or gain Traveler resources. |
| `region_stat_add` | Change Power, People, Wealth, Order, or Fear. |
| `reputation_add` | Change faction reputation. |
| `clock_add` | Increase or decrease Tale pressure clocks. |
| `route_add` | Move one canonical Season route. |
| `set_flag` | Record stable world, Season, region, Tale, or run facts. |
| `add_card` | Grant a secret, favour, mark, title, ally, or item. |
| `remove_card` | Consume or surrender a card where appropriate. |
| `unlock_tale` | Reserved for later content unlocks. Regular Season I MVP Tales do not require dynamic Tale unlocking. |
| `activate_risk` | Activate persistent political or regional danger. |
| `resolve_risk` | Resolve an existing persistent danger. |
| `add_chronicle` | Generate the canonical Chronicle entry attached to an ending. |

No new effect type may be created for testimony, evidence, public belief, imprisonment, hunger, or supernatural intervention. These outcomes must be represented through existing effects, flags, cards, region stats, routes, and Chronicle entries.

---

## 4. Canonical Season Cards, Secrets, Favours, Marks, and Titles

### 4.1 MVP card set

The Season I MVP should implement no more than ten canonical cards.

| ID | Type | Usage | Source Tale | How gained | Future use | Scope |
|---|---|---|---|---|---|---|
| `secret_chapel_register` | `secret` | `finale_modifier` | The Breathing Mine | Carry the lower chapel register out of Ashwick and keep or publicly authenticate it. | Unlocks evidence presentation in the finale; supports reform, Free Marches, Bog, or blackmail depending on use. | MVP |
| `secret_erased_shift_rolls` | `secret` | `choice_unlock` | The Breathing Mine | Copy, steal, or preserve the altered worker records. | Supports worker claims, Sunmere accusation, Blackfen concession, or Traveler leverage. | MVP |
| `mark_mine_touched` | `mark` | `finale_modifier` | The Breathing Mine | Speak the erased names or accept the mine’s answer. | Strengthens Bog-related finale choices and identifies the Traveler as a witness to ancient obligation. | MVP |
| `secret_hollow_roll` | `secret` | `finale_modifier` | The Hollow Well | Preserve the named dead under public, private, or certified custody. | Supports village petition, Sunmere evidence, Blackfen reform, Bog invocation, or blackmail. | MVP |
| `secret_living_missing` | `secret` | `choice_unlock` | The Hollow Well | Discover that some named people are alive but administratively erased. | Complicates public accusation and can undermine simplistic Sunmere or village narratives. | MVP |
| `mark_name_bound` | `mark` | `finale_modifier` | The Hollow Well | Address the Hollow Voice and complete a meaningful act of naming. | Strengthens Bog-related choices and public witness credibility, while increasing supernatural concern. | MVP |
| `secret_false_toll_charter` | `secret` | `finale_modifier` | The Ferryman’s Debt | Recover or authenticate the altered Reedwake toll charter or Vale writ. | Supports reform, village passage rights, Free Marches, or private leverage. | MVP |
| `secret_hidden_prisoners` | `secret` | `choice_unlock` | The Ferryman’s Debt | Search or expose the convoy’s unlawful prisoners. | Supports convoy exposure, Sunmere intervention, village petition, or Blackfen concession. | MVP |
| `favour_ferryman_passage` | `favour` | `choice_unlock` | The Ferryman’s Debt | Protect the Vale family, acknowledge part of the debt, and reopen Reedwake without betrayal. | Provides trusted passage, strengthens local legitimacy, and supports negotiated finale access. | MVP |
| `title_uncrowned_broker` | `title` | `collection_only` | The Blackfen Claim | Resolve the Season through accumulated private leverage. | Records the Traveler’s Season identity. It does not independently unlock the ending that grants it. | MVP |

### 4.2 Expansion cards

| ID | Type | Usage | Source Tale | Expansion purpose |
|---|---|---|---|---|
| `secret_grain_ledger_fraud` | `secret` | `finale_modifier` | The Ferryman’s Debt | Separates grain fraud from prisoner evidence for a more complex convoy implementation. |
| `favour_mudmere_widows` | `favour` | `choice_unlock` | The Hollow Well | Allows widows and village memory-keepers to support later public testimony. |
| `favour_reedhand_path` | `favour` | `choice_unlock` | The Ferryman’s Debt | Grants access to hidden routes and smuggler logistics in later regions. |
| `mark_river_owed` | `mark` | `finale_modifier` | The Ferryman’s Debt | Deepens the river-oath and Bog relationship. |
| `title_keeper_of_the_names` | `title` | `collection_only` | The Hollow Well | Collection identity for a names-preserved ending. |
| `secret_first_blackfen_bargain` | `secret` | `finale_modifier` | The Breathing Mine | Separates the ancient pact from the Chapel Register. |
| `secret_rusk_order` | `secret` | `choice_unlock` | The Hollow Well | Proves advance authorization to destroy or contaminate the well. |
| `ally_nessa_vale` | `ally` | `choice_unlock` | The Ferryman’s Debt | Supports future passage, regional organizing, or ferry network content. |
| `ally_mira_and_pell` | `ally` | `passive` | The Hollow Well | Preserves child witnesses as later named characters. |
| `favour_reedhand_path` | `favour` | `choice_unlock` | The Ferryman’s Debt | Supports future smuggling and marsh-route Tales. |

Expansion cards should not be added until a future Tale or finale choice is confirmed to read them.

---

## 5. Tale I — The Breathing Mine

### Narrative role in Season

**The Breathing Mine** establishes the economic and moral foundation of the Blackfen crisis.

It introduces:

- production as political survival;
- worker exploitation as an institutional practice;
- erased labor as both crime and administrative policy;
- House Blackfen’s legitimate fear of economic collapse;
- The Bog as memory encoded in oath, stone, and names.

The Tale should leave the player uncertain whether preserving the mine protects the region or perpetuates the violence on which the region depends.

### MVP scope

| Element | MVP target |
|---|---:|
| Scenes | 6 |
| Choices | 15 |
| Endings | 6 |
| Clocks | 3 |
| Cards / secrets / marks | 3 |
| Required playthrough tests | 3 |

Required playthrough tests:

1. **Controlled reopening:** support Blackfen, contain evidence, keep production active.
2. **Worker truth:** rescue miners, expose erased records, strengthen Free Villages.
3. **Ancient/private route:** reach the chapel, preserve or invoke the old pact, obtain secret or mark.

### Canonical clocks

| ID | Label | Max | Starts at | Increases when | Decreases when | Max consequence |
|---|---|---:|---:|---|---|---|
| `mine_collapse` | Mine Collapse | 7 | 2 | Entering unstable galleries, delaying rescue, forcing old braces, reaching the chapel through damaged tunnels. | Reinforcing the brace, choosing the safer route, abandoning deep evidence. | The lower galleries collapse. Rescue choices close, deep evidence may be lost, and fallback resolution becomes more severe. |
| `house_suspicion` | House Suspicion | 5 | 1 | Rejecting House authority, stealing records, using smugglers, openly accusing Maelor before proof is secured. | Entering under House seal, sharing limited findings, negotiating private concessions. | Blackfen attempts to seize evidence, arrest the Traveler, or force a contained ending. |
| `worker_revolt` | Worker Revolt | 5 | 1 | Publicly confirming erased names, abandoning trapped workers, exposing unsafe orders, encouraging the yard to resist. | Rescuing workers, securing compensation, promising public tally reform, preventing Blackfen violence. | The mine yard becomes uncontrollable; House-aligned resolution closes and a radical or chaotic ending becomes likely. |

Clock dependencies:

- `mine_collapse` controls access to rescue, chapel evidence, and the Bog ending.
- `house_suspicion` controls whether evidence can leave the mine openly.
- `worker_revolt` controls whether House authority can survive without reform.

### Canonical flags

#### Tale scope

| Flag | Meaning |
|---|---|
| `tale.mine_entered_under_blackfen_seal` | The Traveler accepted Blackfen’s formal authority to inspect. |
| `tale.mine_used_smuggler_route` | The Traveler entered through Jory Pike’s lower route. |
| `tale.mine_trapped_workers_rescued` | The sealed workers were recovered alive. |
| `tale.mine_chapel_reached` | The buried chapel was reached. |
| `tale.mine_maelor_confessed` | Maelor admitted falsification or abandonment. |
| `tale.mine_evidence_hidden` | Decisive evidence was kept from all public factions. |

#### Season scope

| Flag | Meaning |
|---|---|
| `season.mine_truth_public` | Blackfen’s erased labor system became public knowledge. |
| `season.ashwick_worker_control` | Workers gained formal authority over Ashwick operations. |
| `season.ashwick_reopened_under_blackfen` | The mine reopened under continued House control. |
| `season.ashwick_sealed` | Ashwick ceased production under public or supernatural closure. |

No global flag is required for the MVP.

### Cards / Secrets / Favours / Marks / Titles

| ID | Type | Usage | How gained | Future use |
|---|---|---|---|---|
| `secret_chapel_register` | `secret` | `finale_modifier` | Reach the chapel and preserve the original register. | Enables evidence of Blackfen’s old obligations in the finale. |
| `secret_erased_shift_rolls` | `secret` | `choice_unlock` | Copy or remove the altered worker records. | Supports public accusation, reform, Sunmere intervention, or blackmail. |
| `mark_mine_touched` | `mark` | `finale_modifier` | Speak the erased names and accept the mine’s answer. | Strengthens Bog-related finale choices and changes how ancient evidence is received. |

### Scene map

| Scene ID | Title | Narrative purpose | Pressure introduced | Possible next scenes |
|---|---|---|---|---|
| `scene_mine_yard` | The Yard That Waits | Establish Blackfen, village, and smuggler claims; choose the political frame of entry. | Worker unrest, House expectation, public witness. | `scene_counting_house`, `scene_smuggler_drain` |
| `scene_counting_house` | The Counting House | Reveal altered shift rolls and economic dependence. | House suspicion, evidence pressure. | `scene_sealed_brace`, `scene_smuggler_drain` |
| `scene_smuggler_drain` | The Smuggler’s Drain | Offer illegal access to the lower mine. | Smuggler leverage, collapse risk. | `scene_sealed_brace`, `scene_lower_chapel` |
| `scene_sealed_brace` | The Sealed Brace | Force the rescue-versus-evidence decision. | Collapse, human stakes, worker revolt. | `scene_lower_chapel`, `scene_final_escape` |
| `scene_lower_chapel` | The Chapel Under Stone | Reveal the ancient register and broken obligation. | Bog pressure, evidence conflict. | `scene_final_escape` |
| `scene_final_escape` | The Last Torch | Decide what survives the mine and what becomes public. | Final collapse, evidence seizure, revolt. | Ending resolution |

### Choice map

| Choice ID | Scene | Label | Type | Requirements | Costs | Visible effects | Hidden effects | Flags set | Next scene / ending | Route impact |
|---|---|---|---|---|---|---|---|---|---|---|
| `choice_mine_accept_house_seal` | `scene_mine_yard` | Enter under Blackfen seal | `influence` | None | None | `house_suspicion -1`; Blackfen reputation `+1` | `worker_revolt +1` | `tale.mine_entered_under_blackfen_seal=true` | `scene_counting_house` | `blackfen_holds +1` |
| `choice_mine_enter_as_public_witness` | `scene_mine_yard` | Enter as witness for the families | `resolve` | Resolve at least 1 | `resolve -1` | Free Villages reputation `+1`; `worker_revolt -1` | `house_suspicion +1` | None | `scene_counting_house` | `free_marches +1` |
| `choice_mine_take_smuggler_route` | `scene_mine_yard` | Follow Jory below | `coin` | Coin at least 1 | `coin -1` | `mine_collapse +1`; Smugglers reputation `+1` | `house_suspicion +1` | `tale.mine_used_smuggler_route=true` | `scene_smuggler_drain` | `traveler_blackmail +1` |
| `choice_mine_copy_shift_rolls` | `scene_counting_house` | Copy the scraped names | `leverage` | Leverage at least 1 | `leverage -1` | Add `secret_erased_shift_rolls`; Free Villages reputation `+1` | `house_suspicion +1` | None | `scene_sealed_brace` | None |
| `choice_mine_confront_maelor` | `scene_counting_house` | Force Maelor to explain the rolls | `influence` | Influence at least 1 | `influence -1` | `worker_revolt -1`; Blackfen reputation `-1` | `house_suspicion +1` | `tale.mine_maelor_confessed=true` when later corroborated | `scene_sealed_brace` | `blackfen_reform +1` |
| `choice_mine_ignore_rolls` | `scene_counting_house` | Keep the inspection narrow | `neutral` | None | None | `house_suspicion -1`; `order +1` | `people -1` | None | `scene_sealed_brace` | `blackfen_holds +1` |
| `choice_mine_buy_lower_map` | `scene_smuggler_drain` | Buy the lower route map | `coin` | Coin at least 1 | `coin -1` | `mine_collapse -1`; Smugglers reputation `+1` | None | None | `scene_lower_chapel` | `traveler_blackmail +1` |
| `choice_mine_threaten_jory` | `scene_smuggler_drain` | Threaten Jory with House exposure | `leverage` | Leverage at least 1 | None | Smugglers reputation `-1`; `house_suspicion -1` | `mine_collapse +1` | None | `scene_sealed_brace` | `blackfen_holds +1` |
| `choice_mine_open_brace_now` | `scene_sealed_brace` | Open the brace and rescue the trapped | `resolve` | Resolve at least 1; `mine_collapse` at most 5 | `resolve -1` | `mine_collapse +2`; `people +1`; `worker_revolt -1` | None | `tale.mine_trapped_workers_rescued=true` | `scene_final_escape` | `free_marches +1` |
| `choice_mine_reach_chapel_first` | `scene_sealed_brace` | Reach the chapel before the brace fails | `risk` | `mine_collapse` at most 5 | None | `mine_collapse +2`; `worker_revolt +1` | `house_suspicion +1` | None | `scene_lower_chapel` | `traveler_blackmail +1` |
| `choice_mine_split_effort` | `scene_sealed_brace` | Divide the rescue and search teams | `influence` | Influence at least 2 | `influence -1` | `mine_collapse +1`; `worker_revolt -1`; `house_suspicion +1` | None | None | `scene_lower_chapel` | `blackfen_reform +1` |
| `choice_mine_take_chapel_register` | `scene_lower_chapel` | Carry out the Chapel Register | `secret` | `tale.mine_chapel_reached=true` | None | Add `secret_chapel_register`; `mine_collapse +1` | `house_suspicion +1` | None | `scene_final_escape` | None |
| `choice_mine_speak_erased_names` | `scene_lower_chapel` | Speak the erased names | `resolve` | `tale.mine_chapel_reached=true` | `resolve -1` | `fear +1`; `worker_revolt -1`; add `mark_mine_touched` | `mine_collapse -1` | None | `scene_final_escape` | `bog_wakes +2` |
| `choice_mine_hide_all_evidence` | `scene_final_escape` | Let every faction believe the proof was lost | `leverage` | Has `secret_chapel_register` or `secret_erased_shift_rolls` | None | `leverage +1`; remove public exposure opportunity | `people -1` | `tale.mine_evidence_hidden=true` | `ending_last_torch_thief` | `traveler_blackmail +2` |
| `choice_mine_read_names_in_yard` | `scene_final_escape` | Read the erased names before the yard | `realm_shift` | Has `secret_erased_shift_rolls` or `secret_chapel_register` | None | `people +2`; `power -1`; `worker_revolt +1` | None | `season.mine_truth_public=true` | Ending resolution | `free_marches +2` |
| `choice_mine_reopen_with_worker_tally` | `scene_final_escape` | Reopen only under worker tally | `realm_shift` | `tale.mine_trapped_workers_rescued=true`; `worker_revolt` at least 2 | None | `people +1`; `wealth +1`; `power -1`; `order +1` | None | `season.ashwick_worker_control=true` | `ending_miners_take_control` | `blackfen_reform +2` |
| `choice_mine_support_controlled_reopening` | `scene_final_escape` | Support controlled reopening | `realm_shift` | `mine_collapse` at most 6 | None | `wealth +2`; `order +1`; `people -1` | None | `season.ashwick_reopened_under_blackfen=true` | `ending_mine_reopened` | `blackfen_holds +2` |
| `choice_mine_give_evidence_to_sunmere` | `scene_final_escape` | Place the evidence under Sunmere seal | `secret` | Has `secret_chapel_register` or `secret_erased_shift_rolls` | Remove one presented secret only if content design requires surrender | `power -1`; House Sunmere reputation `+2`; House Blackfen reputation `-1` | None | `season.mine_truth_public=true` | `ending_secret_sold_sunmere` | `sunmere_occupation +2` |

### Ending map

| Ending ID | Title | Alignment | Requirements | Effects | Cards awarded | Route impact | Chronicle | Region believes | What actually happened |
|---|---|---|---|---|---|---|---|---|---|
| `ending_mine_reopened` | The Mine Reopened | House Blackfen | `season.ashwick_reopened_under_blackfen=true`; no collapse at max | `wealth +2`; `order +1`; `people -1`; House Blackfen reputation `+1` | None | `blackfen_holds +2` | `chronicle_mine_reopened` | The Traveler prevented panic and preserved winter production. | Blackfen survived by narrowing truth and preserving the system that erased workers. |
| `ending_miners_take_control` | The Miners Take Control | Free Villages / reform | `season.ashwick_worker_control=true` | `people +2`; `power -1`; `order +1`; Free Villages reputation `+2` | `secret_erased_shift_rolls` if not already held | `blackfen_reform +1`; `free_marches +1` | `chronicle_miners_take_control` | The workers rebelled against erasure rather than labor itself. | Blackfen retained the mine only by surrendering unilateral control over names and safety. |
| `ending_secret_sold_sunmere` | The Secret Sold to Sunmere | House Sunmere | Evidence presented to Sunmere | `power -1`; `fear +1`; House Sunmere reputation `+2` | Preserve evidence only if copied; otherwise remove surrendered card | `sunmere_occupation +2` | `chronicle_mine_sunmere` | Sunmere preserved the truth Blackfen tried to bury. | The evidence survived by becoming a foreign political weapon. |
| `ending_mine_answers` | The Mine Answers | The Bog | Has `mark_mine_touched`; `tale.mine_chapel_reached=true` | `fear +2`; `wealth -1`; The Bog reputation `+2` | `mark_mine_touched` | `bog_wakes +2` | `chronicle_mine_answers` | The mine judged Blackfen’s broken oath. | Naming and ancient obligation became more powerful than House or legal authority. |
| `ending_last_torch_thief` | The Last Torch Thief | Traveler self-interest | `tale.mine_evidence_hidden=true` | `leverage +2`; `people -1`; Smugglers reputation `+1` | Retain relevant secret cards | `traveler_blackmail +2` | `chronicle_last_torch_thief` | The decisive evidence was destroyed in the collapse. | The Traveler escaped carrying the truth as private leverage. |
| `ending_mine_sealed` | The Mine Sealed | Fallback / mixed | No more specific ending matches; collapse max or closure chosen | `wealth -2`; `fear +1`; `order -1`; `people +1` | `secret_chapel_register` only if previously gained | `free_marches +1` or `bog_wakes +1` according to final cause | `chronicle_mine_sealed` | The dead were honored and the dangerous mine closed. | Justice, fear, collapse, and economic loss became inseparable. |

### Chronicle entries

#### `chronicle_mine_reopened`

- **Trigger:** `ending_mine_reopened`
- **Title:** Ashwick Breathes for Blackfen
- **Body:** Ashwick Pit reopened beneath House seal, and the ore carts moved before the mourning ended. Blackfen called the decision necessary for winter. In the workers’ huts, the missing remained fewer in the ledger than in memory.
- **Tags:** `mine`, `blackfen`, `production`, `erased_names`

#### `chronicle_miners_take_control`

- **Trigger:** `ending_miners_take_control`
- **Title:** The Workers Keep the Tally
- **Body:** Ashwick reopened only after its workers claimed the right to count every shift, injury, disappearance, and death. House Blackfen retained the mine, but not the unquestioned authority to decide who had existed.
- **Tags:** `mine`, `free_villages`, `workers`, `reform`

#### `chronicle_mine_sunmere`

- **Trigger:** `ending_secret_sold_sunmere`
- **Title:** Sunmere Carries Ashwick’s Dead
- **Body:** The records of Ashwick passed beneath a white seal and left the Marches under armed witness. The erased were preserved, but their names became part of Sunmere’s case against Blackfen rule.
- **Tags:** `mine`, `sunmere`, `evidence`, `occupation`

#### `chronicle_mine_answers`

- **Trigger:** `ending_mine_answers`
- **Title:** The Hill Remembered
- **Body:** Names were spoken beneath Ashwick, and the mine answered with stone, breath, and black mud. No clerk could explain why some tunnels opened and others sealed. The Marches began to fear that forgotten obligations had learned to enforce themselves.
- **Tags:** `mine`, `bog`, `oath`, `fear`

#### `chronicle_last_torch_thief`

- **Trigger:** `ending_last_torch_thief`
- **Title:** What Survived the Last Torch
- **Body:** Blackfen, the villages, and Sunmere were told that Ashwick’s deepest records vanished in the collapse. The Traveler left the mine carrying proof no public court possessed. From that day, several powerful people watched the road more carefully.
- **Tags:** `mine`, `traveler`, `secret`, `blackmail`

#### `chronicle_mine_sealed`

- **Trigger:** `ending_mine_sealed`
- **Title:** The Gate of Names
- **Body:** Ashwick Pit was sealed, and families carved names into the outer timbers before Blackfen could remove them. The dead gained a monument. The living lost wages, ore, and one more promise that winter would be survivable.
- **Tags:** `mine`, `closure`, `hunger`, `memory`

### Finale carry-forward

#### Routes affected

- `blackfen_holds`
- `blackfen_reform`
- `free_marches`
- `sunmere_occupation`
- `bog_wakes`
- `traveler_blackmail`

#### Finale-relevant flags

- `season.mine_truth_public`
- `season.ashwick_worker_control`
- `season.ashwick_reopened_under_blackfen`
- `season.ashwick_sealed`

#### Finale-relevant cards

- `secret_chapel_register`
- `secret_erased_shift_rolls`
- `mark_mine_touched`

#### Previous endings that matter

- `ending_mine_reopened`
- `ending_miners_take_control`
- `ending_secret_sold_sunmere`
- `ending_mine_answers`
- `ending_last_torch_thief`
- `ending_mine_sealed`

#### Evidence brought to the finale

- erased labor records;
- original worker and oath register;
- testimony from rescued workers;
- proof that House Blackfen preserved production through administrative erasure.

#### Reputation implications

- High Blackfen reputation strengthens controlled reform or House survival.
- High Free Villages reputation strengthens worker and village testimony.
- High Sunmere reputation increases the credibility and danger of Sunmere arbitration.
- High Bog reputation makes ancient evidence politically active rather than dismissible.
- High Smuggler reputation supports private evidence handling and blackmail.

### Expansion content

- Maelor as a fully branching confession or scapegoat character.
- Tovin Ash as a surviving keeper of worker memory.
- Separate `secret_first_blackfen_bargain`.
- Separate winter grain dependency evidence.
- A distinct “Pact Protected” ending.
- A distinct “Secret Exposed” ending separate from worker control.
- A distinct rescue ending focused on trapped miners.
- Multiple chapel interpretations.
- More granular differences between public copies, stolen originals, and Sunmere custody.
- Mine-related future risks such as production collapse, famine, or worker retaliation.

---

## 6. Tale II — The Hollow Well

### Narrative role in Season

**The Hollow Well** shifts the Season from erased labor to erased memory.

It introduces:

- public grief as a political force;
- children as vulnerable witnesses;
- the difference between preserving truth and exploiting testimony;
- House Blackfen’s fear of uncontrolled records;
- Sunmere’s ability to transform witness into jurisdiction;
- The Bog as an archive that remembers without explaining.

The Tale must make truth politically dangerous even when it is morally necessary.

### MVP scope

| Element | MVP target |
|---|---:|
| Scenes | 5 |
| Choices | 14 |
| Endings | 6 |
| Clocks | 3 |
| Cards / secrets / marks | 3 |
| Required playthrough tests | 3 |

Required playthrough tests:

1. **Blackfen containment:** protect Order, allow sealing, prevent full public testimony.
2. **Public naming:** protect children while preserving and publicly reading the names.
3. **Sunmere or Bog route:** place names under Sunmere custody or address the well directly.

### Canonical clocks

| ID | Label | Max | Starts at | Increases when | Decreases when | Max consequence |
|---|---|---:|---:|---|---|---|
| `village_panic` | Village Panic | 5 | 1 | Forcing testimony, speaking inflammatory names, exposing noble involvement without preparation, allowing armed confrontation. | Protecting children, structuring testimony, calming the crowd, securing temporary delay. | The square becomes uncontrollable; Blackfen force or a mass public naming becomes unavoidable. |
| `blackfen_coverup` | Blackfen Cover-Up | 5 | 1 | Yielding records to bailiffs, delaying documentation, allowing children to be isolated, accepting contamination or immediate sealing. | Copying names, exposing Rusk’s authority, securing external or village custody. | Blackfen seals or destroys the evidence and closes public truth routes. |
| `well_whispers` | Well Whispers | 6 | 2 | Asking for more names, addressing the well, speaking erased names, returning children to the well. | Removing children, refusing further questioning, sealing after a completed ritual. | The well answers directly; Bog-related endings become dominant and Fear rises. |

Clock dependencies:

- `village_panic` controls whether testimony remains protective or becomes coercive and revolutionary.
- `blackfen_coverup` controls whether public or external evidence survives.
- `well_whispers` controls supernatural escalation and Name-Bound outcomes.

### Canonical flags

#### Tale scope

| Flag | Meaning |
|---|---|
| `tale.well_children_protected` | The Traveler prevented coercive public questioning of the children. |
| `tale.well_names_copied` | A durable copy of the names was created. |
| `tale.well_sunmere_custody_offered` | Sunmere formally offered to take custody of the names. |
| `tale.well_living_missing_discovered` | The Traveler learned some named people were alive but erased. |
| `tale.well_blackfen_name_spoken` | A name tied to House Blackfen was spoken publicly. |
| `tale.well_addressed_directly` | The Traveler deliberately addressed the Hollow Voice. |

#### Season scope

| Flag | Meaning |
|---|---|
| `season.hollow_names_public` | The names were preserved and spoken publicly. |
| `season.hollow_roll_with_sunmere` | Sunmere holds certified custody of the names. |
| `season.hollow_well_sealed` | The well was sealed under Blackfen or negotiated authority. |
| `season.blackfen_name_from_well` | The well publicly connected House Blackfen to erased memory. |

No global flag is required for the MVP.

### Cards / Secrets / Favours / Marks / Titles

| ID | Type | Usage | How gained | Future use |
|---|---|---|---|---|
| `secret_hollow_roll` | `secret` | `finale_modifier` | Create and preserve a durable copy of the names. | Supports village petition, Sunmere accusation, reform, Bog invocation, or blackmail. |
| `secret_living_missing` | `secret` | `choice_unlock` | Investigate smuggler records and discover living erased people. | Complicates testimony and may expose both Blackfen and smugglers. |
| `mark_name_bound` | `mark` | `finale_modifier` | Address the well and complete a meaningful act of naming. | Strengthens old-pact and Bog finale choices. |

### Scene map

| Scene ID | Title | Narrative purpose | Pressure introduced | Possible next scenes |
|---|---|---|---|---|
| `scene_dry_well` | The Dry Well | Introduce child witnesses, first recognized name, and public fear. | Panic, testimony pressure, supernatural ambiguity. | `scene_sealing_order`, `scene_children_room` |
| `scene_sealing_order` | The Sealing Order | Introduce Blackfen’s attempt to control or destroy the event. | Cover-up, armed authority, deadline. | `scene_children_room`, `scene_sunmere_offer` |
| `scene_children_room` | The Children’s Room | Make protection versus testimony the central moral decision. | Vulnerability, differing categories of names. | `scene_sunmere_offer`, `scene_final_naming` |
| `scene_sunmere_offer` | The Custody of Names | Offer lawful preservation at the cost of external control. | Sunmere leverage, evidence custody. | `scene_final_naming` |
| `scene_final_naming` | The Naming Before Sunset | Resolve whether the names are spoken, sealed, surrendered, hidden, or answered. | Final panic, cover-up, supernatural escalation. | Ending resolution |

### Choice map

| Choice ID | Scene | Label | Type | Requirements | Costs | Visible effects | Hidden effects | Flags set | Next scene / ending | Route impact |
|---|---|---|---|---|---|---|---|---|---|---|
| `choice_well_calm_crowd` | `scene_dry_well` | Calm the square before questioning anyone | `influence` | Influence at least 1 | `influence -1` | `village_panic -1`; `order +1` | `blackfen_coverup +1` | None | `scene_children_room` | `blackfen_holds +1` |
| `choice_well_listen_gently` | `scene_dry_well` | Let the children speak only what they choose | `resolve` | Resolve at least 1 | None | `village_panic -1`; Free Villages reputation `+1`; `well_whispers +1` | None | `tale.well_children_protected=true` | `scene_children_room` | `blackfen_reform +1` |
| `choice_well_call_for_public_witness` | `scene_dry_well` | Ask the village to witness every name | `realm_shift` | None | None | `people +1`; `village_panic +1`; `blackfen_coverup -1` | None | None | `scene_sealing_order` | `free_marches +1` |
| `choice_well_support_temporary_seal` | `scene_sealing_order` | Support temporary closure | `influence` | None | None | `order +1`; `village_panic -1`; `blackfen_coverup +2` | None | None | `scene_children_room` | `blackfen_holds +1` |
| `choice_well_delay_seal` | `scene_sealing_order` | Delay the order until a record is made | `leverage` | Leverage at least 1 | `leverage -1` | `blackfen_coverup -2`; `village_panic +1`; House Blackfen reputation `-1` | None | None | `scene_children_room` | `blackfen_reform +1` |
| `choice_well_defy_bailiffs` | `scene_sealing_order` | Block the bailiffs from the well | `resolve` | Resolve at least 2 | `resolve -1` | `people +1`; `order -1`; `village_panic +1` | `well_whispers +1` | None | `scene_children_room` | `free_marches +1` |
| `choice_well_protect_children` | `scene_children_room` | End all forced questioning | `resolve` | None | None | `village_panic -1`; Free Villages reputation `+1`; House Sunmere reputation `-1` | None | `tale.well_children_protected=true` | `scene_sunmere_offer` | `blackfen_reform +1` |
| `choice_well_record_voluntary_names` | `scene_children_room` | Record only volunteered names | `influence` | Influence at least 1 | `influence -1` | `blackfen_coverup -1`; add `secret_hollow_roll` | `well_whispers +1` | `tale.well_names_copied=true` | `scene_sunmere_offer` | `free_marches +1` |
| `choice_well_press_for_more_names` | `scene_children_room` | Ask the children to continue | `risk` | None | None | `well_whispers +2`; `village_panic +1` | `fear +1` | None | `scene_sunmere_offer` | `bog_wakes +1` |
| `choice_well_investigate_living_names` | `scene_children_room` | Compare the names with smuggler records | `leverage` | Leverage at least 1 | `leverage -1` | Add `secret_living_missing`; Smugglers reputation `-1` | `blackfen_coverup -1` | `tale.well_living_missing_discovered=true` | `scene_sunmere_offer` | `traveler_blackmail +1` |
| `choice_well_give_roll_sunmere` | `scene_sunmere_offer` | Place the names under Sunmere seal | `secret` | Has `secret_hollow_roll` | Optional removal only if original is surrendered | House Sunmere reputation `+2`; `blackfen_coverup -2`; `power -1` | None | `season.hollow_roll_with_sunmere=true` | `scene_final_naming` | `sunmere_occupation +2` |
| `choice_well_refuse_sunmere` | `scene_sunmere_offer` | Keep the names in Mudmere | `resolve` | Has `secret_hollow_roll` | None | Free Villages reputation `+1`; House Sunmere reputation `-1` | `village_panic +1` | None | `scene_final_naming` | `free_marches +1` |
| `choice_well_keep_private_copy` | `scene_sunmere_offer` | Give every faction only part of the list | `leverage` | Has `secret_hollow_roll` | None | `leverage +1`; `people -1` | `blackfen_coverup +1` | None | `scene_final_naming` | `traveler_blackmail +2` |
| `choice_well_read_names_publicly` | `scene_final_naming` | Read the Hollow Roll before sunset | `realm_shift` | Has `secret_hollow_roll`; `village_panic` at most 4 | None | `people +2`; `power -1`; `fear +1` | None | `season.hollow_names_public=true` | `ending_names_returned` | `free_marches +2` |
| `choice_well_allow_sealing` | `scene_final_naming` | Let Blackfen seal the well | `realm_shift` | None | None | `order +1`; `people -1`; `fear +1` | None | `season.hollow_well_sealed=true` | `ending_well_sealed` | `blackfen_holds +2` |
| `choice_well_address_voice` | `scene_final_naming` | Ask the well who was first erased | `risk` | `well_whispers` at least 4 | None | `fear +2`; add `mark_name_bound`; The Bog reputation `+2` | None | `tale.well_addressed_directly=true` | `ending_well_answers` | `bog_wakes +2` |
| `choice_well_speak_blackfen_name` | `scene_final_naming` | Speak the Blackfen name before the square | `secret` | `tale.well_blackfen_name_spoken=true` or narrative evidence available | None | `power -1`; `people +1`; House Blackfen reputation `-2` | `village_panic +1` | `season.blackfen_name_from_well=true` | Ending resolution | `blackfen_reform +1` or `free_marches +1` |

### Ending map

| Ending ID | Title | Alignment | Requirements | Effects | Cards awarded | Route impact | Chronicle | Region believes | What actually happened |
|---|---|---|---|---|---|---|---|---|---|
| `ending_well_sealed` | The Well Sealed | House Blackfen | `season.hollow_well_sealed=true` | `order +1`; `people -1`; `fear +1`; House Blackfen reputation `+1` | None | `blackfen_holds +2` | `chronicle_well_sealed` | Blackfen prevented panic and protected the village. | The House preserved order by ending testimony before memory was complete. |
| `ending_children_spared` | The Children Are Spared | Reform / moderate village | `tale.well_children_protected=true`; no public naming; no Sunmere custody | `people +1`; `fear -1`; `order +1` | `secret_hollow_roll` if already created | `blackfen_reform +2` | `chronicle_children_spared` | The Traveler placed the children above every faction’s demand for proof. | Some truth survived, but the fullest testimony was deliberately left unheard. |
| `ending_names_returned` | The Names Returned | Free Villages | `season.hollow_names_public=true` | `people +2`; `power -1`; Free Villages reputation `+2` | `secret_hollow_roll` | `free_marches +2` | `chronicle_names_returned` | Mudmere restored the erased to public memory. | The names became political claims that Blackfen could no longer administratively contain. |
| `ending_sunmere_gets_names` | Sunmere Gets the Names | House Sunmere | `season.hollow_roll_with_sunmere=true` | `power -1`; `order +1`; House Sunmere reputation `+2` | Retain copy only if created | `sunmere_occupation +2` | `chronicle_sunmere_names` | Sunmere placed the dead beyond Blackfen’s reach. | Mudmere lost control of its own memory as evidence became jurisdiction. |
| `ending_well_answers` | The Well Answers | The Bog | Has `mark_name_bound`; `tale.well_addressed_directly=true` | `fear +2`; `people +1`; The Bog reputation `+2` | `mark_name_bound` | `bog_wakes +2` | `chronicle_well_answers` | The well named what human records had erased. | An ancient archive became an active political authority. |
| `ending_keeper_of_names` | The Keeper of Names | Traveler self-interest / fallback | Has `secret_hollow_roll`; no public, Sunmere, or Bog ending matched | `leverage +2`; `people -1` | `secret_hollow_roll` | `traveler_blackmail +2` | `chronicle_keeper_names` | The complete list was fragmented, disputed, or lost. | The Traveler privately retained the only durable version. |

### Chronicle entries

#### `chronicle_well_sealed`

- **Trigger:** `ending_well_sealed`
- **Title:** Stone Over the Hollow Voice
- **Body:** Blackfen men sealed Mudmere’s old well before every name could be heard. The square became quiet, but no one called it peace. Families began keeping new lists inside their homes.
- **Tags:** `well`, `blackfen`, `coverup`, `fear`

#### `chronicle_children_spared`

- **Trigger:** `ending_children_spared`
- **Title:** The Children Left the Square
- **Body:** The children of Mudmere were removed from every House, elder, and witness who demanded another name. What they had already spoken was preserved. What remained below the well was left unheard rather than torn from them.
- **Tags:** `well`, `children`, `witness`, `reform`

#### `chronicle_names_returned`

- **Trigger:** `ending_names_returned`
- **Title:** Mudmere Reads the Dead
- **Body:** The names from the Hollow Well were read aloud before sunset and copied beyond Blackfen’s ability to erase them. Grief became public record. The village square became a place where authority had to answer the people it claimed never existed.
- **Tags:** `well`, `free_villages`, `names`, `memory`

#### `chronicle_sunmere_names`

- **Trigger:** `ending_sunmere_gets_names`
- **Title:** The Hollow Roll Goes East
- **Body:** Sunmere carried Mudmere’s names beneath a lawful seal. Blackfen could no longer destroy the list, but neither could Mudmere decide how its dead would be used. The road east grew brighter and more dangerous.
- **Tags:** `well`, `sunmere`, `evidence`, `custody`

#### `chronicle_well_answers`

- **Trigger:** `ending_well_answers`
- **Title:** Black Water Under Mudmere
- **Body:** The dry well answered after the Traveler spoke to it as witness rather than object. Water returned dark beneath the stones, and one final name passed through the square. From then on, no House clerk could claim memory belonged only to ink.
- **Tags:** `well`, `bog`, `oath`, `name_bound`

#### `chronicle_keeper_names`

- **Trigger:** `ending_keeper_of_names`
- **Title:** The List No House Possessed
- **Body:** Mudmere kept fragments, Sunmere kept claims, and Blackfen kept denials. The Traveler alone carried the complete Hollow Roll. Every faction understood that the names had survived, but none knew when they might be spoken.
- **Tags:** `well`, `traveler`, `secret`, `blackmail`

### Finale carry-forward

#### Routes affected

- `blackfen_holds`
- `blackfen_reform`
- `free_marches`
- `sunmere_occupation`
- `bog_wakes`
- `traveler_blackmail`

#### Finale-relevant flags

- `season.hollow_names_public`
- `season.hollow_roll_with_sunmere`
- `season.hollow_well_sealed`
- `season.blackfen_name_from_well`

#### Finale-relevant cards

- `secret_hollow_roll`
- `secret_living_missing`
- `mark_name_bound`

#### Previous endings that matter

- `ending_well_sealed`
- `ending_children_spared`
- `ending_names_returned`
- `ending_sunmere_gets_names`
- `ending_well_answers`
- `ending_keeper_of_names`

#### Evidence brought to the finale

- named erased workers, debtors, children, and families;
- proof that Blackfen records were incomplete or manipulated;
- evidence that some “dead” were living people administratively erased;
- a publicly spoken Blackfen-linked name;
- evidence that Sunmere prepared legal custody before the crisis was resolved.

#### Reputation implications

- High Free Villages reputation strengthens the village petition.
- High Blackfen reputation supports reform if the children were protected rather than exploited.
- High Sunmere reputation strengthens formal evidence but also makes occupation more likely.
- High Smuggler reputation may weaken claims based on the Living Missing secret.
- High Bog reputation strengthens interpretation of the well as an oath archive.

### Expansion content

- Bailiff Rusk’s destruction order as a separate secret card.
- Mara Blackfen’s mother as a fully developed dynastic revelation.
- Separate child witness paths for Mira and Pell.
- Old Mother Cael’s deliberate omissions.
- A distinct “Blackfen Name Spoken” ending.
- A distinct “Village Remains Afraid” ending.
- A dedicated favour from Mudmere widows.
- Public testimony mechanics with multiple witness categories.
- Future consequences for living erased people.
- Child witness protection and retaliation in later Tales.

---

## 7. Tale III — The Ferryman’s Debt

### Narrative role in Season

**The Ferryman’s Debt** converts the Season’s accumulated moral crisis into a direct test of territorial legitimacy.

It contributes:

- passage as a form of political power;
- taxation as a claim over people, grain, roads, and movement;
- old promises as enforceable political weapons;
- smugglers as both criminals and infrastructure;
- hidden prisoners and false ledgers as proof of abusive rule;
- personal grief transformed into public obstruction.

The Tale should establish whether House Blackfen still controls the Marches because people consent, because roads function, or because armed men enforce movement.

### MVP scope

| Element | MVP target |
|---|---:|
| Scenes | 6 |
| Choices | 17 |
| Endings | 6 |
| Clocks | 3 |
| Cards / secrets / favours | 3 |
| Required playthrough tests | 3 |

Required playthrough tests:

1. **Blackfen passage:** reopen Reedwake under House authority without public convoy exposure.
2. **Village debt and exposure:** authenticate the old writ, search the convoy, and strengthen village passage rights.
3. **Smuggler or river route:** use private passage, retain evidence, or invoke the river’s older claim.

### Canonical clocks

| ID | Label | Max | Starts at | Increases when | Decreases when | Max consequence |
|---|---|---:|---:|---|---|---|
| `standoff_bloodshed` | Standoff Bloodshed | 6 | 1 | Threatening force, arming the crowd, publicly opening wagons without agreement, cutting the chain, delaying until night. | Securing temporary restraint, negotiating inspection, feeding the crowd, honoring part of the debt. | Violence begins between guards, villagers, and smugglers. Order collapses and peaceful endings close. |
| `convoy_suspicion` | Convoy Suspicion | 5 | 1 | Noticing guarded wagons, comparing manifests, hearing prisoners, exposing ledger contradictions. | Accepting Blackfen’s explanation, allowing restricted passage, surrendering evidence privately. | The crowd demands full search. Blackfen must concede, use force, sacrifice cargo, or lose control. |
| `river_debt` | River Debt | 5 | 1 | Reading the old writ, naming drowned ferrymen, invoking shared passage rights, moving cargo through forbidden water. | Paying compensation, restoring rights, formally acknowledging the Vale obligation. | The river or crossing intervenes physically; Bog-related resolution becomes dominant. |

Clock dependencies:

- `standoff_bloodshed` controls peaceful negotiation versus the burning crossing.
- `convoy_suspicion` controls whether hidden prisoners and illegal cargo remain containable.
- `river_debt` controls whether the old promise remains a legal claim or becomes ancient enforcement.

### Canonical flags

#### Tale scope

| Flag | Meaning |
|---|---|
| `tale.reedwake_edrin_heard` | The Traveler formally heard Edrin’s claim before acting. |
| `tale.reedwake_old_writ_authenticated` | Nessa’s damaged writ or charter was accepted as credible evidence. |
| `tale.reedwake_convoy_searched` | The convoy was materially inspected. |
| `tale.reedwake_prisoners_freed` | Unlawfully held prisoners were released or escaped. |
| `tale.reedwake_smuggler_passage_used` | Kel Reedhand’s route was used to move people, cargo, or evidence. |
| `tale.reedwake_evidence_hidden` | Decisive crossing or convoy evidence was retained privately. |

#### Season scope

| Flag | Meaning |
|---|---|
| `season.vale_debt_acknowledged` | House Blackfen publicly or formally acknowledged the Vale debt. |
| `season.reedwake_shared_passage` | Reedwake became subject to shared village or Vale passage rights. |
| `season.convoy_crimes_exposed` | Hidden prisoners or unlawful convoy orders became public. |
| `season.blackfen_grain_redirected` | Convoy grain or grain authority was redirected to villages. |

#### Region scope

| Flag | Meaning |
|---|---|
| `region.reedwake_crossing_burned` | Reedwake’s ferry infrastructure was destroyed or rendered unusable by violence. |

No global flag is required for the MVP.

### Cards / Secrets / Favours / Marks / Titles

| ID | Type | Usage | How gained | Future use |
|---|---|---|---|---|
| `secret_false_toll_charter` | `secret` | `finale_modifier` | Authenticate and preserve the Vale writ or original shared toll compact. | Supports reform, village autonomy, or Traveler leverage in the finale. |
| `secret_hidden_prisoners` | `secret` | `choice_unlock` | Search or secretly inspect the guarded wagon and preserve proof of unlawful detention. | Supports Free Villages, Sunmere intervention, Blackfen reform, or blackmail. |
| `favour_ferryman_passage` | `favour` | `choice_unlock` | Protect Edrin and Nessa while resolving the crossing without betrayal. | Represents trusted future passage and local support. |

### Scene map

| Scene ID | Title | Narrative purpose | Pressure introduced | Possible next scenes |
|---|---|---|---|---|
| `scene_chained_ferry` | The Chained Ferry | Establish the public standoff, convoy, crowd, and river. | Bloodshed deadline, road control, hunger. | `scene_ferryman_claim`, `scene_convoy_tarps` |
| `scene_ferryman_claim` | The Ferryman’s Claim | Reveal the unpaid Vale debt and old passage promise. | Legitimacy, inherited obligation, personal grief. | `scene_convoy_tarps`, `scene_old_writ` |
| `scene_convoy_tarps` | The Convoy Under Tarps | Investigate guarded wagons and official Blackfen claims. | Suspicion, hidden prisoners, sealed authority. | `scene_village_bank`, `scene_reedhand_offer`, `scene_old_writ` |
| `scene_village_bank` | The Village Bank | Define village demands and the danger of collective action. | Hunger, crowd organization, rebellion. | `scene_reedhand_offer`, `scene_old_writ`, `scene_midstream_judgment` |
| `scene_reedhand_offer` | The Reedhand Offer | Present smuggler alternatives and compromised solutions. | Private passage, criminal leverage, hidden logistics. | `scene_old_writ`, `scene_midstream_judgment` |
| `scene_old_writ` | The Old Writ | Authenticate the Vale claim and prepare final settlement. | Legal precedent, family sacrifice, river memory. | `scene_midstream_judgment` |
| `scene_midstream_judgment` | The Midstream Judgment | Resolve passage, debt, convoy evidence, grain, and authority. | Final bloodshed, river debt, public legitimacy. | Ending resolution |

The MVP may represent `scene_village_bank` and `scene_reedhand_offer` as mutually optional branches while keeping a total of six active scenes in a typical playthrough.

### Choice map

| Choice ID | Scene | Label | Type | Requirements | Costs | Visible effects | Hidden effects | Flags set | Next scene / ending | Route impact |
|---|---|---|---|---|---|---|---|---|---|---|
| `choice_reedwake_demand_restraint` | `scene_chained_ferry` | Order both banks to lower their weapons | `influence` | Influence at least 1 | `influence -1` | `standoff_bloodshed -1`; `order +1` | None | None | `scene_ferryman_claim` | `blackfen_reform +1` |
| `choice_reedwake_side_with_blackfen` | `scene_chained_ferry` | Declare the convoy must pass | `influence` | None | None | House Blackfen reputation `+1`; `standoff_bloodshed +1`; `people -1` | None | None | `scene_convoy_tarps` | `blackfen_holds +1` |
| `choice_reedwake_hear_edrin_first` | `scene_chained_ferry` | Hear the ferryman before touching the chain | `neutral` | None | None | `river_debt +1`; Free Villages reputation `+1` | `convoy_suspicion +1` | `tale.reedwake_edrin_heard=true` | `scene_ferryman_claim` | `free_marches +1` |
| `choice_reedwake_offer_private_payment` | `scene_ferryman_claim` | Offer private compensation for passage | `coin` | Coin at least 1 | `coin -1` | `river_debt -1`; `standoff_bloodshed -1` | `people -1` | None | `scene_convoy_tarps` | `blackfen_holds +1` |
| `choice_reedwake_demand_public_acknowledgment` | `scene_ferryman_claim` | Make Blackfen answer the debt publicly | `leverage` | Leverage at least 1 | `leverage -1` | `people +1`; `river_debt +1`; House Blackfen reputation `-1` | None | None | `scene_old_writ` | `blackfen_reform +1` |
| `choice_reedwake_call_edrin_obstructionist` | `scene_ferryman_claim` | Reduce the claim to unlawful obstruction | `influence` | None | None | `order +1`; `people -1`; `standoff_bloodshed +1` | None | None | `scene_convoy_tarps` | `blackfen_holds +1` |
| `choice_reedwake_request_limited_inspection` | `scene_convoy_tarps` | Negotiate a limited inspection | `influence` | Influence at least 1 | `influence -1` | `convoy_suspicion +1`; `standoff_bloodshed -1`; House Blackfen reputation `-1` | None | `tale.reedwake_convoy_searched=true` | `scene_village_bank` | `blackfen_reform +1` |
| `choice_reedwake_force_wagon_open` | `scene_convoy_tarps` | Open the guarded wagon before both banks | `resolve` | Resolve at least 2 | `resolve -1` | `convoy_suspicion +2`; `standoff_bloodshed +2`; `power -1` | Add `secret_hidden_prisoners` if prisoners found | `tale.reedwake_convoy_searched=true` | `scene_village_bank` | `free_marches +2` |
| `choice_reedwake_secretly_inspect` | `scene_convoy_tarps` | Inspect the wagon without alerting the crowd | `risk` | None | None | `convoy_suspicion +1`; add `secret_hidden_prisoners` | `standoff_bloodshed +1` if discovered | `tale.reedwake_convoy_searched=true` | `scene_reedhand_offer` | `traveler_blackmail +1` |
| `choice_reedwake_accept_manifest` | `scene_convoy_tarps` | Accept Blackfen’s sealed manifest | `neutral` | None | None | `order +1`; `convoy_suspicion -1` | `people -1` | None | `scene_village_bank` | `blackfen_holds +1` |
| `choice_reedwake_support_public_search` | `scene_village_bank` | Back the villagers’ demand to search every wagon | `realm_shift` | `convoy_suspicion` at least 2 | None | `people +1`; `power -1`; `standoff_bloodshed +1` | None | None | `scene_midstream_judgment` | `free_marches +1` |
| `choice_reedwake_promise_grain_share` | `scene_village_bank` | Secure village restraint through grain | `influence` | Influence at least 1 | `influence -1` | `standoff_bloodshed -2`; `wealth -1`; `people +1` | None | `season.blackfen_grain_redirected=true` if later honored | `scene_midstream_judgment` | `blackfen_reform +1` |
| `choice_reedwake_encourage_blockade` | `scene_village_bank` | Declare that no sealed convoy passes unsearched | `realm_shift` | None | None | `people +2`; `order -1`; `standoff_bloodshed +1` | None | None | `scene_midstream_judgment` | `free_marches +2` |
| `choice_reedwake_buy_manifest` | `scene_reedhand_offer` | Buy Kel’s convoy manifest | `coin` | Coin at least 1 | `coin -1` | Add `secret_hidden_prisoners`; Smugglers reputation `+1`; `convoy_suspicion +1` | None | None | `scene_old_writ` | `traveler_blackmail +1` |
| `choice_reedwake_move_prisoners_marsh` | `scene_reedhand_offer` | Move the prisoners through the reeds | `coin` | Coin at least 1; has `secret_hidden_prisoners` | `coin -1` | `standoff_bloodshed -1`; Smugglers reputation `+2`; House Blackfen reputation `-1` | `order -1` | `tale.reedwake_prisoners_freed=true`; `tale.reedwake_smuggler_passage_used=true` | `scene_midstream_judgment` | `traveler_blackmail +1` |
| `choice_reedwake_hide_evidence_with_kel` | `scene_reedhand_offer` | Let the convoy pass and keep the proof | `leverage` | Has `secret_hidden_prisoners` | None | `leverage +1`; `people -1`; `convoy_suspicion -1` | None | `tale.reedwake_evidence_hidden=true` | `scene_old_writ` | `traveler_blackmail +2` |
| `choice_reedwake_authenticate_writ` | `scene_old_writ` | Authenticate the Vale writ before witnesses | `leverage` | Leverage at least 1 or `tale.reedwake_edrin_heard=true` | None | Add `secret_false_toll_charter`; `river_debt +1`; `people +1` | House Blackfen reputation `-1` | `tale.reedwake_old_writ_authenticated=true` | `scene_midstream_judgment` | `blackfen_reform +1` |
| `choice_reedwake_hide_writ` | `scene_old_writ` | Keep the writ from every bank | `secret` | `tale.reedwake_old_writ_authenticated=true` | None | `leverage +1`; `people -1` | `river_debt +1` | `tale.reedwake_evidence_hidden=true` | `scene_midstream_judgment` | `traveler_blackmail +2` |
| `choice_reedwake_honor_debt` | `scene_midstream_judgment` | Restore the Vale claim and shared passage rights | `realm_shift` | Has `secret_false_toll_charter`; `standoff_bloodshed` at most 4 | None | `people +1`; `power -1`; `order +1`; `river_debt -2` | None | `season.vale_debt_acknowledged=true`; `season.reedwake_shared_passage=true` | `ending_debt_honored` | `blackfen_reform +2` |
| `choice_reedwake_force_passage` | `scene_midstream_judgment` | Cut the chain and force the convoy through | `resolve` | Resolve at least 1 | `resolve -1` | `power +1`; `order +1`; `people -1`; `standoff_bloodshed +1` | None | None | `ending_ferry_reopened` | `blackfen_holds +2` |
| `choice_reedwake_expose_convoy` | `scene_midstream_judgment` | Reveal the prisoners and illegal orders | `secret` | Has `secret_hidden_prisoners` | None | `power -1`; `people +2`; House Blackfen reputation `-2` | `standoff_bloodshed +1` | `season.convoy_crimes_exposed=true` | `ending_convoy_exposed` | `free_marches +2` |
| `choice_reedwake_give_evidence_sunmere` | `scene_midstream_judgment` | Place the convoy evidence under Sunmere witness | `secret` | Has `secret_hidden_prisoners` | Optional removal if original evidence surrendered | `power -1`; House Sunmere reputation `+2`; `order +1` | None | `season.convoy_crimes_exposed=true` | `ending_sunmere_crossing` | `sunmere_occupation +2` |
| `choice_reedwake_invoke_river` | `scene_midstream_judgment` | Read the drowned names and cast the false seal into the river | `risk` | Has `secret_false_toll_charter`; `river_debt` at least 3 | None | `fear +2`; `river_debt +2`; The Bog reputation `+2` | `order -1` | None | `ending_river_no_lord` | `bog_wakes +2` |
| `choice_reedwake_redirect_grain` | `scene_midstream_judgment` | Send part of the convoy’s grain to the villages | `realm_shift` | `standoff_bloodshed` at most 5 | None | `people +1`; `wealth -1`; `order -1` | None | `season.blackfen_grain_redirected=true` | Ending resolution | `free_marches +1` |
| `choice_reedwake_burn_crossing` | `scene_midstream_judgment` | Let neither House nor crowd control Reedwake | `risk` | `standoff_bloodshed` at least 5 | None | `order -2`; `wealth -1`; `fear +1` | None | `region.reedwake_crossing_burned=true` | `ending_crossing_burns` | No strong route; `sunmere_occupation +1` as consequence |

### Ending map

| Ending ID | Title | Alignment | Requirements | Effects | Cards awarded | Route impact | Chronicle | Region believes | What actually happened |
|---|---|---|---|---|---|---|---|---|---|
| `ending_ferry_reopened` | The Ferry Reopened | House Blackfen | Forced passage or negotiated passage without acknowledged debt or exposure | `power +1`; `order +1`; `people -1`; House Blackfen reputation `+1` | None | `blackfen_holds +2` | `chronicle_ferry_reopened` | The Traveler prevented a local grievance from starving the Marches. | Blackfen reasserted passage without resolving the promise beneath its toll rights. |
| `ending_debt_honored` | The Debt Honored | Reform / Free Villages | `season.vale_debt_acknowledged=true`; `season.reedwake_shared_passage=true` | `people +1`; `order +1`; `power -1`; Free Villages reputation `+1` | `favour_ferryman_passage`; retain `secret_false_toll_charter` if copied | `blackfen_reform +2` | `chronicle_debt_honored` | Reedwake became proof that old promises could still bind a House. | Blackfen preserved the road by admitting that the road was never solely its property. |
| `ending_convoy_exposed` | The Convoy Exposed | Free Villages | `season.convoy_crimes_exposed=true`; evidence exposed publicly rather than to Sunmere alone | `people +2`; `power -1`; `order -1`; Free Villages reputation `+2` | `secret_hidden_prisoners` if copied | `free_marches +2` | `chronicle_convoy_exposed` | Blackfen’s wagons carried prisoners and false authority under sealed cloth. | The truth strengthened the villages while bringing the crossing closer to revolt. |
| `ending_sunmere_crossing` | Sunmere Witnesses Reedwake | House Sunmere | Convoy evidence given under Sunmere witness | `power -1`; `order +1`; House Sunmere reputation `+2` | Retain copy only if established | `sunmere_occupation +2` | `chronicle_sunmere_reedwake` | Sunmere protected unlawful prisoners and preserved lawful passage. | Blackfen’s road failure became part of a prepared case for external control. |
| `ending_river_no_lord` | The River Chooses No Lord | The Bog | `river_debt` reaches max or river invoked with authenticated writ | `fear +2`; `order -1`; The Bog reputation `+2` | `secret_false_toll_charter`; favour not granted | `bog_wakes +2` | `chronicle_river_no_lord` | The river judged the crossing and rejected every claimant. | Ancient obligation displaced House, village, and smuggler control alike. |
| `ending_secret_at_river` | The Secret Kept at the River | Traveler self-interest / fallback | `tale.reedwake_evidence_hidden=true`; no stronger ending | `leverage +2`; `people -1`; Smugglers reputation `+1` | Retain `secret_hidden_prisoners` and/or `secret_false_toll_charter` | `traveler_blackmail +2` | `chronicle_secret_river` | A narrow settlement reopened the road without decisive proof. | The Traveler retained the evidence capable of breaking that settlement later. |
| `ending_crossing_burns` | The Crossing Burns | Catastrophic fallback | `region.reedwake_crossing_burned=true` or `standoff_bloodshed` at max without settlement | `order -2`; `wealth -1`; `fear +1`; Power `-1` | None | `sunmere_occupation +1`; `free_marches +1` | `chronicle_crossing_burns` | Reedwake became the first battlefield in a broader rebellion. | Hunger, armed panic, smuggler opportunity, and political failure destroyed the infrastructure all factions needed. |

The MVP should implement six primary ending records. `ending_crossing_burns` may function as the Tale’s catastrophic fallback while `ending_secret_at_river` functions as the ordinary fallback when no aligned ending resolves.

### Chronicle entries

#### `chronicle_ferry_reopened`

- **Trigger:** `ending_ferry_reopened`
- **Title:** Blackfen Crosses Reedwake
- **Body:** The ferry returned to the east bank and the sealed convoy crossed under House guard. Blackfen called the road restored. At the ferry house, the old debt remained unpaid and the toll chain acquired new meaning.
- **Tags:** `reedwake`, `blackfen`, `passage`, `order`

#### `chronicle_debt_honored`

- **Trigger:** `ending_debt_honored`
- **Title:** The Vale Claim Is Read
- **Body:** House Blackfen acknowledged the promise that had kept Reedwake open during an older famine. The ferry resumed under shared rights, and other villages began searching their homes for damaged writs and forgotten obligations.
- **Tags:** `reedwake`, `debt`, `reform`, `passage`

#### `chronicle_convoy_exposed`

- **Trigger:** `ending_convoy_exposed`
- **Title:** The Tarped Wagons Open
- **Body:** The guarded wagons at Reedwake were opened before both banks. Prisoners and sealed orders emerged where Blackfen had promised only tax records. The crossing became proof that House roads carried more than grain.
- **Tags:** `reedwake`, `free_villages`, `prisoners`, `evidence`

#### `chronicle_sunmere_reedwake`

- **Trigger:** `ending_sunmere_crossing`
- **Title:** White Seals at Reedwake
- **Body:** Sunmere witnesses took custody of the convoy evidence and sheltered those found beneath the tarps. The crossing reopened, but every copy of the testimony pointed east. Blackfen’s failure of passage became an argument for foreign protection.
- **Tags:** `reedwake`, `sunmere`, `witness`, `occupation`

#### `chronicle_river_no_lord`

- **Trigger:** `ending_river_no_lord`
- **Title:** The River Refuses the Seal
- **Body:** The false toll seal entered the river, and Reedwake answered with rising stones, straining chains, and water no ferryman could command. Neither House nor village claimed victory. Passage continued only after the drowned names were spoken.
- **Tags:** `reedwake`, `bog`, `river`, `oath`

#### `chronicle_secret_river`

- **Trigger:** `ending_secret_at_river`
- **Title:** What the Crossing Did Not Hear
- **Body:** Reedwake reopened under terms vague enough for every faction to claim success. The decisive writ or convoy proof never reached the crowd. It left the crossing in the Traveler’s possession.
- **Tags:** `reedwake`, `traveler`, `secret`, `blackmail`

#### `chronicle_crossing_burns`

- **Trigger:** `ending_crossing_burns`
- **Title:** The Road Ends in Fire
- **Body:** Reedwake’s ferry house burned as guards, villagers, and hidden boats fought over the crossing. Grain, orders, and bodies entered the same black water. By dawn, the Marches had lost both a road and the belief that Blackfen could keep roads open.
- **Tags:** `reedwake`, `fire`, `disorder`, `legitimacy`

### Finale carry-forward

#### Routes affected

- `blackfen_holds`
- `blackfen_reform`
- `free_marches`
- `sunmere_occupation`
- `bog_wakes`
- `traveler_blackmail`

#### Finale-relevant flags

- `season.vale_debt_acknowledged`
- `season.reedwake_shared_passage`
- `season.convoy_crimes_exposed`
- `season.blackfen_grain_redirected`
- `region.reedwake_crossing_burned`

#### Finale-relevant cards

- `secret_false_toll_charter`
- `secret_hidden_prisoners`
- `favour_ferryman_passage`

#### Previous endings that matter

- `ending_ferry_reopened`
- `ending_debt_honored`
- `ending_convoy_exposed`
- `ending_sunmere_crossing`
- `ending_river_no_lord`
- `ending_secret_at_river`
- `ending_crossing_burns`

#### Evidence brought to the finale

- proof that Blackfen’s toll rights were altered or incomplete;
- proof of an unpaid hereditary passage obligation;
- evidence of unlawful convoy prisoners;
- evidence of House seizure or grain manipulation;
- proof that Blackfen lost practical control of an essential road.

#### Reputation implications

- High Blackfen reputation supports reopening and negotiated concession.
- High Free Villages reputation gives village inspection demands political credibility.
- High Sunmere reputation allows evidence to become lawful intervention.
- High Smuggler reputation increases private movement and leverage options.
- High Bog reputation makes the drowned passage obligation harder to dismiss.

### Expansion content

- Separate `secret_grain_ledger_fraud`.
- The identity and future relevance of individual prisoners.
- Nessa Vale as an ally card.
- Kel Reedhand’s ford network as a favour.
- A dedicated “Grain Given to the Villages” ending.
- A dedicated “Ferryman’s Favor” ending separate from Debt Honored.
- A fully distinct “Smugglers Paid” ending.
- A `mark_river_owed` card.
- Edrin’s possible death or martyrdom.
- Alternate versions of the old Blackfen promise.
- Multiple convoy cargo compositions.
- A Sunmere-connected hidden prisoner.
- Long-term infrastructure restoration after the crossing burns.

---

## 8. Finale — The Blackfen Claim

### Finale purpose

**The Blackfen Claim** resolves the accumulated political transformation of the Blackfen Marches.

It is not a normal Tale and should not be structured around isolated local clocks.

The finale must:

- read compressed state from the three regular Tales;
- evaluate route momentum;
- inspect decisive Season flags and cards;
- consider previous Tale endings;
- read faction reputation;
- read the region’s final political condition;
- allow the Traveler to present, suppress, combine, or weaponize evidence;
- resolve one canonical Season ending;
- generate one Season Chronicle entry.

The finale must not require every prior flag, card, or ending.

A player who completed all three Tales through different paths must still reach a coherent finale.

### State read model

#### Routes

The finale reads all six canonical routes:

```txt
blackfen_holds
blackfen_reform
free_marches
sunmere_occupation
bog_wakes
traveler_blackmail
```

#### Season flags

Primary finale flags:

```txt
season.mine_truth_public
season.ashwick_worker_control
season.ashwick_reopened_under_blackfen
season.ashwick_sealed

season.hollow_names_public
season.hollow_roll_with_sunmere
season.hollow_well_sealed
season.blackfen_name_from_well

season.vale_debt_acknowledged
season.reedwake_shared_passage
season.convoy_crimes_exposed
season.blackfen_grain_redirected
```

#### Region flags

```txt
region.reedwake_crossing_burned
```

#### Cards, secrets, favours, and marks

Primary finale cards:

```txt
secret_chapel_register
secret_erased_shift_rolls
mark_mine_touched
secret_hollow_roll
secret_living_missing
mark_name_bound
secret_false_toll_charter
secret_hidden_prisoners
favour_ferryman_passage
```

#### Previous Tale endings

The finale should read the completed ending ID for each regular Tale.

The finale should not require exact combinations of all three endings. Previous endings provide contextual bonuses, choice labels, and helpful conditions.

#### Faction reputation

The finale reads reputation with:

```txt
house_blackfen
free_villages
house_sunmere
blackfen_smugglers
the_bog
```

Reputation should:

- unlock or strengthen a small number of choices;
- influence whether testimony is believed;
- not independently determine the Season ending.

#### Region stats

The finale reads:

```txt
Power
People
Wealth
Order
Fear
```

Key interpretations:

- High `power` supports House survival or controlled reform.
- High `people` supports Free Marches and credible village organization.
- High `wealth` makes continued Blackfen or reform governance more viable.
- High `order` supports controlled constitutional outcomes.
- Low `order` strengthens occupation, revolt, or catastrophic ancient intervention.
- High `fear` strengthens Bog and coercive outcomes.
- Extremely low `wealth` should make radical settlements more fragile, but not impossible.

### Finale scenes

| Scene ID | Title | Purpose | State read | Possible major choices |
|---|---|---|---|---|
| `scene_low_hall` | The Low Hall | Assemble factions and establish who recognizes the Traveler. | Faction reputation, previous endings, active marks and favours. | Declare neutral witness; stand with Blackfen; stand with villages; accept Sunmere protection; refuse all formal standing. |
| `scene_tables_of_proof` | The Tables of Proof | Present, challenge, conceal, or combine evidence from prior Tales. | Secret cards, public flags, Sunmere custody flags, Traveler blackmail route. | Reveal Chapel Register; reveal Hollow Roll; read Reedwake writ; expose hidden prisoners; present only selected evidence; keep all evidence private. |
| `scene_village_petition` | The Village Petition | Determine whether village claims form a coherent political program. | `people`, Free Villages reputation, worker control, public names, shared passage. | Back autonomy; demand protections only; expose internal divisions; require grain guarantees. |
| `scene_sunmere_offer` | The Sunmere Offer | Present occupation or arbitration as lawful protection. | Sunmere reputation, Sunmere evidence flags, `sunmere_occupation`, `order`, `power`. | Invite arbitration; reject Sunmere; expose prepared occupation; trade evidence for protection. |
| `scene_blackfen_response` | The Marsh-Wolf Response | Give Blackfen a final chance to defend, reform, threaten, or concede. | Blackfen reputation, `power`, `wealth`, `order`, Blackfen route values, public evidence. | Support unchanged claim; force reform; demand abdication; accept limited concessions; expose founding illegitimacy. |
| `scene_floor_runs_black` | The Floor Runs Black | Allow ancient obligations to become active when sufficiently awakened. | `bog_wakes`, Bog reputation, marks, Chapel Register, Hollow Roll, false charter, `fear`. | Invoke the old pact; speak names; deny the Bog; bind human settlement to old terms. |
| `scene_final_claim` | The Final Claim | Make the decisive political commitment and resolve the Season ending. | All routes, selected finale choices, region stats, key flags, cards, reputation. | Support Blackfen; impose reform; back Free Marches; accept Sunmere occupation; submit to old obligations; retain secrets and break public settlement. |

### Finale major choices

| Choice ID | Label | Type | Requirements | Effects | Route impact | Possible ending influence |
|---|---|---|---|---|---|---|
| `choice_finale_reveal_chapel_register` | Reveal the Chapel Register | `secret` | Has `secret_chapel_register` | House Blackfen reputation `-1`; Free Villages reputation `+1`; set `season.finale_chapel_register_revealed=true` | `blackfen_reform +1` or `bog_wakes +1` based on framing | Strengthens Blackfen Reform, Free Marches, or Bog Wakes. |
| `choice_finale_reveal_shift_rolls` | Present the Erased Shift Rolls | `secret` | Has `secret_erased_shift_rolls` | `power -1`; `people +1`; set `season.finale_shift_rolls_revealed=true` | `free_marches +1` | Strengthens Free Marches and Reform; weakens unchanged Blackfen rule. |
| `choice_finale_reveal_hollow_roll` | Read the Hollow Roll | `secret` | Has `secret_hollow_roll` or `season.hollow_names_public=true` | `people +1`; `fear +1`; set `season.finale_hollow_roll_revealed=true` | `free_marches +1` or `bog_wakes +1` | Strengthens Free Marches, Reform, Sunmere if under its custody, or Bog Wakes. |
| `choice_finale_reveal_living_missing` | Reveal the Living Missing | `secret` | Has `secret_living_missing` | Smugglers reputation `-1`; House Blackfen reputation `-1`; set `season.finale_living_missing_revealed=true` | `blackfen_reform +1` | Complicates simplistic accusation; supports reform over total moral certainty. |
| `choice_finale_read_reedwake_writ` | Read the Reedwake Writ | `secret` | Has `secret_false_toll_charter` or `season.vale_debt_acknowledged=true` | `power -1`; `people +1`; set `season.finale_reedwake_writ_revealed=true` | `blackfen_reform +1` or `free_marches +1` | Strengthens Reform or Free Marches. |
| `choice_finale_expose_hidden_prisoners` | Name the Prisoners from the Tarped Wagons | `secret` | Has `secret_hidden_prisoners` or `season.convoy_crimes_exposed=true` | `power -1`; House Sunmere reputation `+1`; Free Villages reputation `+1` | `sunmere_occupation +1` or `free_marches +1` | Weakens Blackfen Holds; strengthens Sunmere or Free Marches. |
| `choice_finale_call_ferryman_favour` | Bring Reedwake’s Keepers into the Hall | `favour` | Has `favour_ferryman_passage` | `people +1`; `order +1`; set `season.finale_reedwake_witnesses_present=true` | `blackfen_reform +1` | Supports negotiated Reform or Free Marches. |
| `choice_finale_support_blackfen_claim` | Support Blackfen’s Continuing Claim | `realm_shift` | Blackfen reputation at least 0; `power` at least 2 | `order +1`; `people -1` | `blackfen_holds +2` | Primary Blackfen Holds choice. |
| `choice_finale_force_reform` | Preserve the House Under Binding Concessions | `realm_shift` | `blackfen_reform` at least 2; at least one public evidence flag or secret card | `order +1`; `power -1`; `people +1` | `blackfen_reform +2` | Primary Blackfen Reform choice. |
| `choice_finale_back_free_villages` | Back a Charter of Free Marches | `realm_shift` | `free_marches` at least 2; `people` at least 3 | `people +1`; `power -1`; `order -1` | `free_marches +2` | Primary Free Marches choice. |
| `choice_finale_invite_sunmere` | Invite Sunmere Arbitration and Protection | `realm_shift` | `sunmere_occupation` at least 2 or Sunmere holds evidence | `order +1`; `power -1`; House Sunmere reputation `+1` | `sunmere_occupation +2` | Primary Sunmere Occupation choice. |
| `choice_finale_expose_sunmere_charter` | Reveal Sunmere’s Prepared Occupation Terms | `leverage` | Sunmere reputation at most 1 or relevant finale investigation | House Sunmere reputation `-2`; `people +1` | `sunmere_occupation -1`; `blackfen_reform +1` | Blocks or weakens Sunmere Occupation. |
| `choice_finale_invoke_old_pact` | Bind the Settlement to the Old Oaths | `realm_shift` | `bog_wakes` at least 2; has one mark and one ancient evidence card | `fear +1`; `power -1`; The Bog reputation `+1` | `bog_wakes +2` | Primary Bog Wakes choice. |
| `choice_finale_deny_bog` | Deny the Marsh Any Standing in Human Rule | `resolve` | None | `fear -1`; The Bog reputation `-2`; `order +1` | `bog_wakes -1`; `blackfen_holds +1` | Weakens Bog Wakes; supports human institutional endings. |
| `choice_finale_keep_all_secrets` | Keep Every Faction Dependent on What You Know | `leverage` | Has at least three qualifying secret cards; `traveler_blackmail` at least 3 | `leverage +2`; `people -1`; set `season.finale_secrets_withheld=true` | `traveler_blackmail +2` | Primary Traveler’s Secret choice. |
| `choice_finale_trade_private_settlement` | Offer Each Faction Only the Truth It Fears | `leverage` | Has at least two qualifying secrets; Smugglers reputation at least 0 | `order +1`; `people -1`; `power -1` | `traveler_blackmail +1` | Supports Traveler’s Secret as a less overt blackmail outcome. |

### Season ending gates

Ending selection should follow the canonical ending priority model:

1. Filter endings whose requirements are satisfied.
2. Select the highest-priority ending.
3. Use fallback logic when no primary ending qualifies.

Recommended priority order where multiple outcomes qualify:

```txt
Bog Wakes
Traveler’s Secret
Sunmere Occupation
Free Marches
Blackfen Reform
Blackfen Holds
```

This order should not be treated as moral ranking. It prevents exceptional state-driven endings from being overwritten by broad institutional routes.

#### `season_ending_blackfen_holds`

| Field | Definition |
|---|---|
| Title | Blackfen Holds |
| Political alignment | House Blackfen |
| Primary route requirements | `blackfen_holds >= 3` |
| Helpful flags/cards | `season.ashwick_reopened_under_blackfen`; `season.hollow_well_sealed`; ferry reopened without debt acknowledgment; high Blackfen reputation |
| Blocking conditions | `region.reedwake_crossing_burned=true` with very low Order; two or more decisive public exposure flags; `bog_wakes >= 4`; `traveler_blackmail >= 4` with withheld secrets |
| Helpful region stats | `power >= 3`; `order >= 3`; `wealth >= 2` |
| Fallback logic | Default institutional ending when Blackfen remains functional and no stronger reform, occupation, village, Bog, or blackmail gate qualifies |
| Effects | `power +1`; `order +1`; `people -1`; set Season completed |
| Chronicle entry | `chronicle_season_blackfen_holds` |

#### `season_ending_blackfen_reform`

| Field | Definition |
|---|---|
| Title | Blackfen Reform |
| Political alignment | Reformist House Blackfen / negotiated settlement |
| Primary route requirements | `blackfen_reform >= 3` |
| Helpful flags/cards | `season.ashwick_worker_control`; `season.vale_debt_acknowledged`; `season.reedwake_shared_passage`; `tale.well_children_protected`; `secret_chapel_register`; `favour_ferryman_passage` |
| Blocking conditions | `power <= 1`; `order <= 1`; `sunmere_occupation >= 5`; `bog_wakes >= 5` |
| Helpful region stats | `power >= 2`; `people >= 2`; `order >= 2` |
| Fallback logic | Preferred over Blackfen Holds when meaningful concessions were established and House authority remains viable |
| Effects | `power -1`; `people +1`; `order +1`; set Season completed |
| Chronicle entry | `chronicle_season_blackfen_reform` |

#### `season_ending_free_marches`

| Field | Definition |
|---|---|
| Title | Free Marches |
| Political alignment | Free Villages / local autonomy |
| Primary route requirements | `free_marches >= 4` |
| Helpful flags/cards | `season.mine_truth_public`; `season.ashwick_worker_control`; `season.hollow_names_public`; `season.reedwake_shared_passage`; `season.convoy_crimes_exposed`; `secret_hollow_roll` |
| Blocking conditions | `people <= 2`; `order <= 0`; `sunmere_occupation >= 5`; Blackfen remains dominant with `power >= 5` |
| Helpful region stats | `people >= 3`; `power <= 3`; `order >= 1` |
| Fallback logic | If Free Marches qualifies but Order is critically low, the ending still resolves but Chronicle emphasizes fragility and hunger |
| Effects | `people +1`; `power -2`; `order -1`; set Season completed |
| Chronicle entry | `chronicle_season_free_marches` |

#### `season_ending_sunmere_occupation`

| Field | Definition |
|---|---|
| Title | Sunmere Occupation |
| Political alignment | House Sunmere |
| Primary route requirements | `sunmere_occupation >= 4` |
| Helpful flags/cards | `season.hollow_roll_with_sunmere`; Sunmere custody of mine evidence; Sunmere witness to convoy crimes; `secret_hidden_prisoners`; low Blackfen reputation |
| Blocking conditions | Sunmere prepared charter exposed and Sunmere reputation below 0; `bog_wakes >= 5`; strong Free Marches with `people >= 4` and `order >= 3` |
| Helpful region stats | `power <= 2` or `order <= 2`; `fear >= 2` |
| Fallback logic | Preferred when Blackfen legitimacy and road control collapse and Sunmere holds certified evidence |
| Effects | `order +1`; `power` becomes externally controlled through Season ending state; `people -1`; set Season completed |
| Chronicle entry | `chronicle_season_sunmere_occupation` |

#### `season_ending_bog_wakes`

| Field | Definition |
|---|---|
| Title | Bog Wakes |
| Political alignment | The Bog / ancient obligation |
| Primary route requirements | `bog_wakes >= 4` |
| Helpful flags/cards | `mark_mine_touched`; `mark_name_bound`; `secret_chapel_register`; `secret_hollow_roll`; `secret_false_toll_charter`; two or more ancient sites answered |
| Blocking conditions | `bog_wakes <= 3`; no ancient mark or evidence; finale choice explicitly denies Bog with strong Order |
| Helpful region stats | `fear >= 3`; `order <= 3` |
| Fallback logic | Requires both route momentum and concrete ancient evidence or marks; route alone is insufficient |
| Effects | `fear +2`; `power -1`; `order -1`; set Season completed |
| Chronicle entry | `chronicle_season_bog_wakes` |

#### `season_ending_traveler_secret`

| Field | Definition |
|---|---|
| Title | Traveler’s Secret |
| Political alignment | Traveler self-interest |
| Primary route requirements | `traveler_blackmail >= 4` |
| Helpful flags/cards | At least three of: `secret_chapel_register`, `secret_erased_shift_rolls`, `secret_hollow_roll`, `secret_living_missing`, `secret_false_toll_charter`, `secret_hidden_prisoners`; evidence hidden in at least two Tales |
| Blocking conditions | Most decisive evidence already surrendered publicly; Traveler has fewer than three qualifying secrets; `bog_wakes >= 5` with ancient enforcement active |
| Helpful region stats | No strict requirement; low `order` and divided routes make the outcome more plausible |
| Fallback logic | Requires accumulated private leverage, not merely a high route value |
| Effects | `leverage +2`; `people -1`; set Season completed; add `title_uncrowned_broker` |
| Chronicle entry | `chronicle_season_traveler_secret` |

### Season ending Chronicle entries

#### `chronicle_season_blackfen_holds`

- **Trigger:** `season_ending_blackfen_holds`
- **Title:** The Marsh-Wolf Endures
- **Body:** House Blackfen retained its claim over levy, judgment, roads, and production. Concessions were narrow, records remained incomplete, and several crimes were assigned to expendable hands. The Marches entered winter under an authority many hated and still depended upon.
- **Tags:** `season_ending`, `blackfen`, `order`, `endurance`

#### `chronicle_season_blackfen_reform`

- **Trigger:** `season_ending_blackfen_reform`
- **Title:** The House That Admitted Its Debts
- **Body:** House Blackfen survived by surrendering the right to rule without witness. Workers kept their own tally, names entered public record, and old passage rights gained force. The House endured, but endurance was no longer accepted as innocence.
- **Tags:** `season_ending`, `blackfen`, `reform`, `accountability`

#### `chronicle_season_free_marches`

- **Trigger:** `season_ending_free_marches`
- **Title:** The Roads Belong to Those Who Walk Them
- **Body:** The villages broke Blackfen’s exclusive claim and formed a fragile charter over mines, wells, grain, and crossings. No crown recognized them, and no House promised protection. For the first time, the Marches faced hunger under decisions they could call their own.
- **Tags:** `season_ending`, `free_villages`, `autonomy`, `fragility`

#### `chronicle_season_sunmere_occupation`

- **Trigger:** `season_ending_sunmere_occupation`
- **Title:** White Banners Over Blackfen
- **Body:** Sunmere entered the Marches under witness, law, and promises of protection. Blackfen’s records became evidence, its failures became mandate, and its roads passed beneath a brighter seal. The region gained order and lost the right to pretend intervention was not conquest.
- **Tags:** `season_ending`, `sunmere`, `occupation`, `law`

#### `chronicle_season_bog_wakes`

- **Trigger:** `season_ending_bog_wakes`
- **Title:** The Marches Remember Their Oldest Claim
- **Body:** Black water crossed the floor of Blackfen Hall, and names spoken at mine, well, and river returned together. Human charters failed to contain what the land remembered. The Marches did not gain a ruler; they gained an obligation that no living House could amend.
- **Tags:** `season_ending`, `bog`, `oath`, `memory`

#### `chronicle_season_traveler_secret`

- **Trigger:** `season_ending_traveler_secret`
- **Title:** The Uncrowned Broker Leaves the Hall
- **Body:** No faction secured a complete victory at Blackfen Hall. Each left believing the Traveler possessed enough truth to destroy the settlement they had accepted. The Marches remained governed by visible claims and an invisible hand on every sealed record.
- **Tags:** `season_ending`, `traveler`, `blackmail`, `secrets`

### Expansion content

- A dedicated Season ending for the Traveler becoming a scapegoat.
- A distinct catastrophic civil-war ending.
- A split between moderate and radical Free Villages.
- A separate “Blackfen abdicates for Mara” ending.
- Detailed Sunmere occupation terms.
- Jory Pike sabotage inside the hearing.
- Forged evidence and evidence-validation subplots.
- A fully developed founding claim that distinguishes legal Crown authority from marsh oath.
- A separate Blackfen Reform route where Lord Garron survives versus one led by Mara.
- Long-term effects on Season II access and assassination risk.
- Conditional appearances by rescued miners, named children, prisoners, and ferrymen.
- Separate Season title rewards for each ending.

---

## 9. Finale Carry-Forward Matrix

| Tale | Routes | Flags | Cards / Secrets | Evidence | Possible finale influence |
|---|---|---|---|---|---|
| The Breathing Mine | `blackfen_holds`, `blackfen_reform`, `free_marches`, `sunmere_occupation`, `bog_wakes`, `traveler_blackmail` | `season.mine_truth_public`; `season.ashwick_worker_control`; `season.ashwick_reopened_under_blackfen`; `season.ashwick_sealed` | `secret_chapel_register`; `secret_erased_shift_rolls`; `mark_mine_touched` | Erased worker rolls, rescued testimony, old chapel register, proof of economic dependency | Determines whether Blackfen appears necessary, reformable, exploitative, oath-breaking, or vulnerable to blackmail. |
| The Hollow Well | `blackfen_holds`, `blackfen_reform`, `free_marches`, `sunmere_occupation`, `bog_wakes`, `traveler_blackmail` | `season.hollow_names_public`; `season.hollow_roll_with_sunmere`; `season.hollow_well_sealed`; `season.blackfen_name_from_well` | `secret_hollow_roll`; `secret_living_missing`; `mark_name_bound` | Names of erased people, child testimony, living missing, noble implication, Sunmere custody | Determines whether public memory, protected testimony, foreign legal custody, ancient witness, or private possession controls the hearing. |
| The Ferryman’s Debt | `blackfen_holds`, `blackfen_reform`, `free_marches`, `sunmere_occupation`, `bog_wakes`, `traveler_blackmail` | `season.vale_debt_acknowledged`; `season.reedwake_shared_passage`; `season.convoy_crimes_exposed`; `season.blackfen_grain_redirected`; `region.reedwake_crossing_burned` | `secret_false_toll_charter`; `secret_hidden_prisoners`; `favour_ferryman_passage` | Vale writ, altered toll charter, hidden prisoners, illegal convoy orders, road failure | Determines whether Blackfen still controls passage, whether village claims have legal precedent, whether Sunmere has intervention evidence, and whether the Traveler controls decisive documents. |

### Controlled carry-forward rule

The finale should not inspect every regular Tale choice.

For each Tale, the finale should primarily read:

```txt
1 completed ending
2–4 Season or region flags
0–3 relevant cards
route values
faction reputation
region stats
```

Run-level and Tale-local flags should not normally be read by the finale.

---

## 10. MVP vs Expansion Content

### 10.1 MVP Tales

```txt
The Breathing Mine
The Hollow Well
The Ferryman’s Debt
The Blackfen Claim
```

All three regular Tales must be playable before the finale is considered complete.

### 10.2 MVP regular Tale endings

#### The Breathing Mine

```txt
The Mine Reopened
The Miners Take Control
The Secret Sold to Sunmere
The Mine Answers
The Last Torch Thief
The Mine Sealed
```

#### The Hollow Well

```txt
The Well Sealed
The Children Are Spared
The Names Returned
Sunmere Gets the Names
The Well Answers
The Keeper of Names
```

#### The Ferryman’s Debt

```txt
The Ferry Reopened
The Debt Honored
The Convoy Exposed
Sunmere Witnesses Reedwake
The River Chooses No Lord
The Secret Kept at the River
```

`The Crossing Burns` should exist as a catastrophic fallback result if the bloodshed clock reaches maximum.

### 10.3 MVP cards

```txt
secret_chapel_register
secret_erased_shift_rolls
mark_mine_touched
secret_hollow_roll
secret_living_missing
mark_name_bound
secret_false_toll_charter
secret_hidden_prisoners
favour_ferryman_passage
title_uncrowned_broker
```

### 10.4 MVP finale outcomes

```txt
Blackfen Holds
Blackfen Reform
Free Marches
Sunmere Occupation
Bog Wakes
Traveler’s Secret
```

### 10.5 Expansion endings

Potential expansion endings include:

```txt
Pact Protected
Secret Exposed
Rescue at the Last Brace
The Blackfen Name Spoken
The Village Remains Afraid
The Ferryman’s Favor
The Smugglers Paid
The Grain Given to the Villages
The Scapegoat Road
Civil War in the Marches
Mara’s Claim
```

### 10.6 Expansion characters

Characters that may receive deeper implementation after MVP:

```txt
Tovin Ash
Maelor Venn
Lady Ysabet Blackfen
Old Mother Cael
Mira Fen
Pell Dain
Bailiff Orlan Rusk
Nessa Vale
Edrin Vale
Kel Reedhand
Ser Caldus Mere
Sister Elayne Sol
Jory Pike
Mara Blackfen
Lord Garron Blackfen
```

MVP may include these characters as scene participants, but should not implement separate relationship systems or character-specific subplots beyond faction reputation and stable cards.

### 10.7 Expansion cards

```txt
secret_first_blackfen_bargain
secret_grain_ledger_fraud
secret_rusk_order
favour_mudmere_widows
favour_reedhand_path
mark_river_owed
title_keeper_of_the_names
ally_nessa_vale
ally_mira_and_pell
```

### 10.8 Expansion routes

No additional Season I route is approved for MVP.

Potential future political directions such as worker revolution, smuggler rule, civil war, or Mara’s personal succession must be represented through endings, flags, risks, and future content until a later Season architecture review approves additional routes.

### 10.9 Future gamebook material

The narrative foundation contains enough material for expanded gamebook or premium Tale editions involving:

- alternate entry approaches;
- additional character confrontations;
- longer evidence investigations;
- more granular rescue paths;
- character-specific testimony;
- mutually contradictory records;
- local family histories;
- hidden prisoner identities;
- physical document custody;
- additional endings;
- post-ending epilogues;
- Season II hooks.

These should not enter the MVP until the core deterministic Season loop is validated.

---

## 11. Implementation Order

### 1. Align The Breathing Mine with this plan

The Breathing Mine is the reference Tale for production, clocks, cards, effects, endings, Chronicle entries, and state carry-forward.

Aligning it first establishes the canonical pattern for:

- six-scene Tale structure;
- three-clock pressure model;
- controlled effects;
- ending resolution;
- route updates;
- Finale-relevant state.

### 2. Align The Hollow Well with this plan

The Hollow Well should be audited second because it tests a different kind of pressure:

- testimony rather than physical rescue;
- protection versus exploitation;
- public evidence versus custody;
- supernatural memory without combat.

This validates that the same engine contracts can support politically different Tales.

### 3. Implement The Ferryman’s Debt

The Ferryman’s Debt should be the first Tale implemented directly from this conversion plan.

It should prove that the plan is sufficiently precise to implement a complete Tale without returning to the narrative foundation.

Particular attention should be given to:

- the distinction between toll rights, the Vale debt, and convoy evidence;
- preventing excessive branching in the middle scenes;
- keeping smuggler solutions politically useful but morally compromised;
- ensuring exactly three clocks remain meaningful;
- compressing convoy cargo into stable evidence cards and flags.

### 4. Implement The Blackfen Claim finale

The finale should only be implemented after all regular Tales produce stable:

- ending IDs;
- Season flags;
- cards;
- route values;
- region stat changes;
- faction reputation changes.

The finale should be built as a state reader rather than as a hardcoded list of every possible Tale combination.

### 5. Run Season I full QA

Season QA should test:

- all regular Tale endings;
- fallback ending availability;
- all route contributions;
- all cards used by at least one future choice;
- all Finale outcomes;
- mixed playthroughs that do not strongly favor one route;
- contradictory evidence combinations;
- low-resource Traveler paths;
- extreme region stat states;
- Chronicle order and content.

### 6. Only then consider Supabase runtime persistence

Persistence should not be introduced until:

- content contracts are stable;
- state serialization is validated;
- Tale and finale replay behavior is understood;
- RunSummary and Chronicle generation are deterministic.

The persistence layer must store validated content and state. It must not compensate for unstable content design.

### 7. Only later consider CMS or editorial automation

A CMS, Creator Studio persistence layer, or automated narrative pipeline should be considered only after the manual Season I conversion proves:

- stable ids;
- reusable validation;
- controlled card and flag scopes;
- predictable content structures;
- reliable carry-forward into a finale.

Editorial automation should reproduce a proven process rather than define the process for the first time.

---

## 12. Definition of Ready

A regular Tale is ready for implementation only when:

```txt
[ ] Narrative role defined
[ ] MVP scenes selected
[ ] Choice map complete
[ ] Effects controlled
[ ] Exactly 3 clocks defined
[ ] Clock maximum consequences defined
[ ] Canonical flags defined
[ ] Flag scopes reviewed
[ ] Endings mapped
[ ] Fallback ending defined
[ ] Chronicle entries drafted
[ ] Cards, secrets, favours, marks, and titles defined
[ ] Every MVP card has a future use
[ ] Route impacts defined
[ ] Finale carry-forward defined
[ ] Required playthrough tests defined
[ ] Public belief and actual consequence defined for each ending
[ ] Expansion content separated
[ ] No unsupported resource, stat, choice type, effect type, card type, or route added
[ ] Stable implementation-friendly ids reviewed
```

The Season finale is ready for implementation only when:

```txt
[ ] All regular Tale ending ids are stable
[ ] All Finale-relevant flags are stable
[ ] All MVP card ids are stable
[ ] All six route ids are implemented consistently
[ ] Region stat effects from regular Tales are defined
[ ] Faction reputation effects from regular Tales are defined
[ ] Finale state read model is complete
[ ] Finale scenes are mapped
[ ] Finale major choices are mapped
[ ] All six Season ending gates are defined
[ ] Every Season ending has fallback and blocking logic
[ ] Season Chronicle entries are drafted
[ ] Mixed-route playthrough cases are specified
[ ] Exceptional endings cannot be accidentally overridden by broad fallback endings
```

---

## 13. Definition of Done

A regular Tale is implemented when:

```txt
[ ] Play route exists
[ ] Studio preview exists
[ ] Tale editor data exists
[ ] Scene data uses stable canonical ids
[ ] Choice data uses stable canonical ids
[ ] Exactly 3 canonical clocks are active
[ ] Content validation passes
[ ] Runtime validation passes
[ ] Every choice target resolves
[ ] Every ending requirement resolves
[ ] Fallback ending resolves when no aligned ending matches
[ ] All numeric effects remain within controlled limits
[ ] All important flags use approved scopes
[ ] All awarded cards have valid contracts
[ ] All route effects use canonical Season routes
[ ] 3 required playthrough tests pass
[ ] RunSummary serializes
[ ] Chronicle entries generate
[ ] Finale carry-forward state serializes
[ ] Existing Tales still pass
[ ] pnpm exec tsc --noEmit passes
[ ] pnpm test passes
[ ] pnpm build passes
```

The Season finale is implemented when:

```txt
[ ] Finale reads routes
[ ] Finale reads approved Season and region flags
[ ] Finale reads approved cards, secrets, favours, and marks
[ ] Finale reads prior Tale endings
[ ] Finale reads faction reputation
[ ] Finale reads region stats
[ ] Finale does not require every possible prior flag
[ ] Finale choices correctly enforce requirements
[ ] All six Season endings are reachable
[ ] No Season ending is reachable without its core political conditions
[ ] Blackfen Holds functions as controlled institutional fallback
[ ] Blackfen Reform requires both viability and concession
[ ] Free Marches requires meaningful People support
[ ] Sunmere Occupation requires evidence or collapsed legitimacy
[ ] Bog Wakes requires route momentum plus ancient evidence or marks
[ ] Traveler’s Secret requires multiple privately held secrets
[ ] Season ending priority resolves deterministically
[ ] One Season Chronicle entry generates
[ ] Season completion state serializes
[ ] Full Season mixed-route QA passes
[ ] Existing regular Tale tests still pass
[ ] pnpm exec tsc --noEmit passes
[ ] pnpm test passes
[ ] pnpm build passes
```
