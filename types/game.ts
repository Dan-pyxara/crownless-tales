/**
 * Crownless Tales — domain model
 *
 * These types describe a deterministic, state-driven narrative engine.
 * The UI prototype is populated entirely from typed mock data that conforms
 * to these types. No engine logic lives here — only the shape of content and
 * runtime state so the mock layer can later be swapped for a real engine.
 */

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

export type ID = string

/** Traveler-held resources spent by choices. */
export type ResourceKey = 'influence' | 'coin' | 'leverage' | 'resolve'

/** Persistent region statistics manipulated by Tales. */
export type RegionStatKey =
  | 'power'
  | 'people'
  | 'wealth'
  | 'order'
  | 'fear'

/** The five traveler archetypes. */
export type TravelerPathKey =
  | 'envoy'
  | 'broker'
  | 'spy'
  | 'warden'
  | 'outcast'

/** Classification used to color and label a choice. */
export type ChoiceType =
  | 'influence'
  | 'coin'
  | 'leverage'
  | 'resolve'
  | 'favour'
  | 'secret'
  | 'item'
  | 'risk'
  | 'realm_shift'
  | 'neutral'

/** Every mutation a choice or scene can apply to world state. */
export type EffectType =
  | 'resource_add'
  | 'region_stat_add'
  | 'reputation_add'
  | 'clock_add'
  | 'route_add'
  | 'set_flag'
  | 'add_card'
  | 'remove_card'
  | 'unlock_tale'
  | 'activate_risk'
  | 'resolve_risk'
  | 'add_chronicle'

/** Gates that must pass before a choice is available. */
export type RequirementType =
  | 'has_card'
  | 'not_has_card'
  | 'region_stat_at_least'
  | 'region_stat_at_most'
  | 'reputation_at_least'
  | 'reputation_at_most'
  | 'resource_at_least'
  | 'has_flag'
  | 'flag_is'
  | 'route_at_least'
  | 'clock_at_least'
  | 'clock_at_most'
  | 'choice_selected'
  | 'tale_completed'

export type CardKind = 'title' | 'mark' | 'secret' | 'favour' | 'item'

/* ------------------------------------------------------------------ */
/* Requirements & Effects                                              */
/* ------------------------------------------------------------------ */

export interface Requirement {
  id: ID
  type: RequirementType
  /** Target key: card id, stat key, faction id, flag key, route key… */
  target: string
  /** Comparison value when relevant. */
  value?: number | boolean | string
  label: string
}

export interface Effect {
  id: ID
  type: EffectType
  /** Target key: resource, stat, faction, clock, route, flag, card, tale… */
  target: string
  value?: number | boolean | string
  /** Whether the player sees this effect before committing to the choice. */
  hidden: boolean
  label: string
}

/* ------------------------------------------------------------------ */
/* Content hierarchy                                                   */
/* ------------------------------------------------------------------ */

export interface Choice {
  id: ID
  sceneId: ID
  type: ChoiceType
  label: string
  body?: string
  requirements: Requirement[]
  costs: Effect[]
  visibleEffects: Effect[]
  hiddenEffects: Effect[]
  nextSceneId?: ID
  endingId?: ID
  /** Optional teaser for risk choices. */
  possibleReward?: string
}

export interface Scene {
  id: ID
  taleId: ID
  title: string
  body: string
  imageKey?: string
  objective?: string
  onEnterEffects: Effect[]
  choiceIds: ID[]
}

export interface PressureClock {
  id: ID
  label: string
  value: number
  max: number
  /** Narrative meaning when the clock fills. */
  trigger?: string
}

export interface TaleEnding {
  id: ID
  title: string
  summary: string
  isFallback?: boolean
  requirements?: Requirement[]
  priority?: number
}

export type Ending = TaleEnding

export interface Tale {
  id: ID
  slug: string
  regionId: ID
  title: string
  pitch: string
  localConflict: string
  politicalQuestion: string
  factionIds: ID[]
  initialClocks: PressureClock[]
  startSceneId: ID
  endings: TaleEnding[]
  /** State keys the Tale reads. */
  reads: string[]
  /** State keys the Tale writes. */
  writes: string[]
  locked?: boolean
  status?: 'available' | 'locked' | 'complete'
  /** Position on the region map, in percentages. */
  map?: { x: number; y: number }
}

export interface Faction {
  id: ID
  name: string
  sigil: string
  disposition: 'ally' | 'hostile' | 'neutral' | 'rival'
  standing: number
  description: string
}

export interface Route {
  id: ID
  key: string
  label: string
  description: string
  value: number
  max: number
}

export interface Risk {
  id: ID
  label: string
  severity: 'low' | 'medium' | 'high'
  description: string
  active: boolean
}

export interface GameCard {
  id: ID
  kind: CardKind
  name: string
  description: string
}

export interface RegionStat {
  key: RegionStatKey
  label: string
  value: number
}

export type RegionState = Record<RegionStatKey, number>
export type SeasonState = {
  seasonId: ID
  turn: number
  regionStates: Record<ID, RegionState>
  routes: Record<string, number>
  flags: Record<string, boolean>
  finaleUnlocked: boolean
  unlockedTaleIds: ID[]
  completedTaleIds: ID[]
  activeRiskIds: ID[]
}

export interface Region {
  id: ID
  slug: string
  seasonId: ID
  title: string
  mapAsset?: string
  stats: RegionStat[]
  controlFactionId: ID
  factionIds: ID[]
  riskIds: ID[]
  taleIds: ID[]
}

export interface Season {
  id: ID
  slug: string
  worldId: ID
  title: string
  subtitle: string
  politicalQuestion: string
  mainHouseId: ID
  regionId: ID
  routeKeys: string[]
  finaleTaleId: ID
  endings: string[]
  visualTheme: string
}

export interface World {
  id: ID
  slug: string
  gameId: ID
  title: string
  description: string
  premise: string
  tone: string
  metadata: Record<string, string>
}

export interface Game {
  id: ID
  title: string
  tagline: string
  worldIds: ID[]
}

/* ------------------------------------------------------------------ */
/* Traveler & run state                                                */
/* ------------------------------------------------------------------ */

export interface TravelerPath {
  key: TravelerPathKey
  name: string
  description: string
  playStyle: string
  startingResources: Partial<Record<ResourceKey, number>>
}

export interface ReputationEntry {
  factionId: ID
  factionName: string
  value: number
}

export interface Traveler {
  id: ID
  name: string
  epithet: string
  pathKey: TravelerPathKey
  resources: Record<ResourceKey, number>
  titles: GameCard[]
  marks: GameCard[]
  secrets: GameCard[]
  favours: GameCard[]
  items: GameCard[]
  reputation: ReputationEntry[]
  endingsDiscovered: string[]
}

export interface ChronicleEntry {
  id: ID
  title: string
  body: string
  season: string
  taleTitle?: string
}

export interface TaleResult {
  taleId: ID
  taleTitle: string
  endingTitle: string
  narration: string
  regionChanges: { label: string; delta: number }[]
  gainedCards: GameCard[]
  rarityPercent: number
}

export type AppliedChoice = {
  sceneId: ID
  choiceId: ID
  appliedEffects: Effect[]
  appliedAtTurn?: number
}

/** A snapshot of live runtime state used by the gameplay + debug views. */
export interface RunState {
  travelerId: ID
  resources: Record<ResourceKey, number>
  regionStats: RegionState
  routes: Record<string, number>
  flags: Record<string, boolean>
  currentSceneId: ID
  clocks: PressureClock[]
}

export type TaleRunState = RunState & {
  taleId: ID
  flags: Record<string, boolean>
  sceneHistory: ID[]
  visitedScenes: ID[]
  visibleChoiceIds: ID[]
  selectedChoices: ID[]
  appliedChoices: AppliedChoice[]
  status: 'active' | 'completed'
  endingId?: ID
}

export type GameState = {
  traveler: Traveler
  regionState: RegionState & {
    activeRisks: ID[]
    unlockedTales: ID[]
    flags: Record<string, boolean>
  }
  seasonState: SeasonState
  taleRunState: TaleRunState
  chronicleEntries: ChronicleEntry[]
}

export type UnlockRule = {
  id: ID
  label: string
  requirements: Requirement[]
  effects: Effect[]
}

export type FlagScope = 'region' | 'season' | 'tale'

export type ValueChange = {
  key: string
  before: number
  after: number
  delta: number
}

export type ResourceChange = ValueChange
export type RegionStatChange = ValueChange
export type RouteChange = ValueChange
export type ReputationChange = ValueChange & { factionName: string }
export type ClockChange = ValueChange & { label: string; max: number }

export type RunSummary = {
  id: string
  taleId: string
  taleTitle: string
  seasonId: string
  regionId: string
  traveler: {
    id: string
    name: string
    pathKey: TravelerPathKey
    epithet: string
  }
  startedAt?: string
  completedAt?: string
  selectedChoices: ID[]
  visitedScenes: ID[]
  appliedChoices: AppliedChoice[]
  endingId?: ID
  endingTitle?: string
  resourceChanges: ResourceChange[]
  regionStatChanges: RegionStatChange[]
  routeChanges: RouteChange[]
  clockChanges: ClockChange[]
  reputationChanges: ReputationChange[]
  cardsGained: ID[]
  cardsLost: ID[]
  risksActivated: ID[]
  risksResolved: ID[]
  flagsSet: Array<{
    scope: FlagScope
    key: string
    value: boolean | number | string
  }>
  chronicleEntries: ChronicleEntry[]
}

/* ------------------------------------------------------------------ */
/* View models for mock composition                                    */
/* ------------------------------------------------------------------ */

export interface RegionScreenView {
  region: Region
  controlFaction: Faction
  factions: Faction[]
  risks: Risk[]
  routes: Route[]
  tales: Tale[]
}

export interface GameplayScreenView {
  tale: Tale
  regionTitle: string
  scene: Scene
  choices: Choice[]
  clocks: PressureClock[]
  resources: { key: string; label: string; value: number }[]
  cards: GameCard[]
}

/* ------------------------------------------------------------------ */
/* Studio: content tree + validation                                  */
/* ------------------------------------------------------------------ */

export type TreeNodeKind =
  | 'game'
  | 'world'
  | 'season'
  | 'region'
  | 'tale'
  | 'scene'
  | 'choice'
  | 'effect'

export interface ContentTreeNode {
  id: ID
  kind: TreeNodeKind
  label: string
  meta?: string
  children?: ContentTreeNode[]
}

export interface StudioCounts {
  worlds: number
  seasons: number
  regions: number
  tales: number
  scenes: number
  choices: number
  effects: number
}

export type ValidationSeverity = 'critical' | 'warning' | 'info'

export interface ValidationIssue {
  id: ID
  severity: ValidationSeverity
  message: string
  scope: string
}
