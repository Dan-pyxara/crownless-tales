import type { ChronicleEntry, RunState, TaleResult } from '@/types/game'
import { mockCards } from './mock-cards'

const card = (id: string) => mockCards.find((c) => c.id === id)!

export const mockRunState: RunState = {
  travelerId: 'traveler_daniel',
  resources: { influence: 2, coin: 1, leverage: 1, resolve: 3 },
  regionStats: { power: 3, people: 2, wealth: 4, order: 2, fear: 3 },
  routes: {
    free_marches: 1,
    blackfen_holds: 2,
    sunmere_occupation: 0,
  },
  flags: {
    foreman_spoke: true,
    chapel_pact_found: false,
  },
  currentSceneId: 'scene_the_foreman',
  clocks: [
    { id: 'clock_mine_collapse', label: 'Mine Collapse', value: 2, max: 7 },
    { id: 'clock_house_suspicion', label: 'House Suspicion', value: 1, max: 5 },
    { id: 'clock_worker_revolt', label: 'Worker Revolt', value: 1, max: 5 },
  ],
}

export const mockTaleResult: TaleResult = {
  taleId: 'tale_breathing_mine',
  taleTitle: 'The Breathing Mine',
  endingTitle: 'The Last Torch Thief',
  narration:
    'You escaped with gold, a cracked lantern, and one secret the mine should have kept.',
  regionChanges: [
    { label: 'Power', delta: -1 },
    { label: 'People', delta: 1 },
    { label: 'Wealth', delta: 1 },
    { label: 'Fear', delta: 2 },
  ],
  gainedCards: [
    card('mark_mine_touched'),
    card('secret_chapel_pact'),
    card('title_last_torch_thief'),
  ],
  rarityPercent: 7.2,
}

export const mockChronicle: ChronicleEntry[] = [
  {
    id: 'chronicle_ferry_reopened',
    title: 'Blackfen Crosses Reedwake',
    body: 'The ferry returned to the east bank and the sealed convoy crossed under House guard. Blackfen called the road restored while the old debt remained unpaid.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_debt_honored',
    title: 'The Vale Claim Is Read',
    body: 'House Blackfen acknowledged the promise that had kept Reedwake open during an older famine. The ferry resumed under shared rights.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_convoy_exposed',
    title: 'The Tarped Wagons Open',
    body: 'Prisoners and sealed orders emerged where Blackfen had promised only tax records. The crossing became proof that House roads carried more than grain.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_sunmere_reedwake',
    title: 'White Seals at Reedwake',
    body: 'Sunmere witnesses took custody of the convoy evidence and sheltered those found beneath the tarps.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_river_no_lord',
    title: 'The River Refuses the Seal',
    body: 'The false toll seal entered the river, and Reedwake answered with rising stones, straining chains, and water no ferryman could command.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_secret_river',
    title: 'What the Crossing Did Not Hear',
    body: 'Reedwake reopened under terms vague enough for every faction to claim success. The decisive proof left in the Traveler’s possession.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_crossing_burns',
    title: 'The Road Ends in Fire',
    body: 'Reedwake’s ferry house burned as guards, villagers, and hidden boats fought over the crossing.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chronicle_mine_reopened',
    title: 'The Mine Reopened',
    body: 'The Traveler prevented panic and preserved winter production, but Blackfen survived by narrowing the truth.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chronicle_miners_take_control',
    title: 'The Miners Take Control',
    body: 'The Ashwick workers forced Blackfen to surrender unilateral control over names and safety.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chronicle_mine_sunmere',
    title: 'The Secret Sold to Sunmere',
    body: 'Sunmere preserved the mine evidence Blackfen tried to bury, but only as a foreign political weapon.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chronicle_mine_answers',
    title: 'The Mine Answers',
    body: 'The mine judged Blackfen’s broken oath before any human authority could contain it.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chronicle_last_torch_thief',
    title: 'The Last Torch Thief',
    body: 'The decisive evidence vanished into private hands as the mine closed behind the Traveler.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chronicle_mine_sealed',
    title: 'The Mine Sealed',
    body: 'The dead were honored and the dangerous mine closed, binding justice to fear and winter loss.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chronicle_names_returned',
    title: 'The Names Returned',
    body: 'Mudmere turned erased names into public memory and common cause.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Hollow Well',
  },
  {
    id: 'chronicle_well_sealed',
    title: 'The Well Sealed',
    body: 'House Blackfen sealed the well before sunset, preserving order and distrust together.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Hollow Well',
  },
  {
    id: 'chronicle_well_sunmere',
    title: 'The Names Under Sunmere Seal',
    body: 'The names left Mudmere under Sunmere seal as lawful custody and foreign leverage.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Hollow Well',
  },
  {
    id: 'chronicle_well_answers',
    title: 'The Well Answers',
    body: 'The Hollow Voice answered a human act of naming before the village could make it law.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Hollow Well',
  },
  {
    id: 'chronicle_children_spared',
    title: 'The Children Spared',
    body: 'Mudmere protected its child witnesses, preserving truth without forcing public testimony.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Hollow Well',
  },
  {
    id: 'chronicle_keeper_of_names',
    title: 'The Keeper of Names',
    body: 'The Traveler kept Mudmere’s names intact but private, making memory into leverage.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Hollow Well',
  },
  {
    id: 'chron_chapel_pact',
    title: 'The Chapel Pact Exposed',
    body: 'After Daniel revealed Blackfen’s first oath beneath the mine, the Free Villages began refusing tax collectors. House Sunmere sent observers to the eastern road.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
  {
    id: 'chron_ferryman',
    title: 'A Debt Repaid in Full',
    body: 'The ferryman crossed Daniel for free at the spring flood, and word spread that the old man now owed the clever traveler — not the other way around.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Ferryman’s Debt',
  },
  {
    id: 'chron_mine_touched',
    title: 'The Mine Remembers',
    body: 'Diggers claim a marked outsider walked the lower tunnels and the mine has breathed easier since. Blackfen guards were doubled regardless.',
    season: 'Season I: The Blackfen Claim',
    taleTitle: 'The Breathing Mine',
  },
]
