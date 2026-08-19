export type Position = 'PG' | 'SG' | 'SF' | 'PF' | 'C'
export type Hand = 'zurdo' | 'diestro'
export type Mode = 'expres' | 'normal' | 'intenso'
export type Tier = 'elite' | 'mid' | 'rebuild'
export type TeamType = 'nba' | 'gleague' | 'europe'
export type Conference = 'East' | 'West' | null

export type GamePhase = 'home' | 'create' | 'decision' | 'event' | 'summary'

export type TrophyName =
  | 'NBA Championship'
  | 'All-Star'
  | 'All-NBA Team'
  | 'MVP'
  | 'Finals MVP'
  | 'Scoring Title'
  | 'DPOY'
  | 'ROY'
  | 'Olympic Gold'
  | 'Olympic Silver'
  | 'Olympic Bronze'
  | 'FIBA World Cup'
  | 'Hall of Fame'

export type Trophy = TrophyName

export interface Team {
  id: string
  name: string
  abbr: string
  conf: Conference
  div: string | null
  color: string
  tier: Tier
  type: TeamType
  logoUrl?: string
}

export interface Player {
  lastName: string
  number: number
  position: Position
  nationality: string
  flag: string
  code: string
  hand: Hand
  mode: Mode
}

export interface CareerPeriod {
  age: number
  ageEnd: number
  team: Team
  contractType: string
  contractValue: number
  ovr: number
  gp: number
  ppg: number
  rpg: number
  apg: number
  trophies: Trophy[]
  narrative: string
  isNationalTeam: false
}

export interface NationalTeamRecord {
  active: boolean
  country: string
  flag: string
  code: string
  gp: number
  totalPts: number
  ppg: number
  apg: number
  trophies: Trophy[]
}

export interface Award {
  name: TrophyName
  count: number
}

export interface TeamOption {
  team: Team
  contractType: string
  contractValue: number
  isStay?: boolean
  isSuperteamForced?: boolean
}

export type DecisionKind = 'draft' | 'market' | 'gleague'

export interface Decision {
  kind: DecisionKind
  title: string
  subtitle: string
  options: TeamOption[]
}

export interface EventOption {
  label: string
  consequenceText: string
  consequenceTone: 'positive' | 'negative' | 'neutral'
  apply: (ctx: EventApplyContext) => EventApplyResult
}

export interface GameEvent {
  id: string
  title: string
  description: string
  options: [EventOption, EventOption]
  isEligible?: (state: GameState) => boolean
}

export interface EventApplyContext {
  ovr: number
  age: number
}

export interface EventApplyResult {
  nextOvrModifier?: number
  currentPeriodGpModifier?: number
  extraDraftOption?: boolean
  forceSuperteam?: boolean
  reducedChampionshipChance?: boolean
  contractBonus?: number
  forceEurope?: boolean
  slowerDecay?: boolean
  activateNationalTeam?: boolean
}

export interface GameState {
  player: Player
  currentAge: number
  currentTeam: Team | null
  currentOvr: number
  peakOvr: number
  currentContract: number
  peakContract: number
  totalGP: number
  totalPTS: number
  totalREB: number
  totalAST: number
  careerHistory: CareerPeriod[]
  nationalTeam: NationalTeamRecord
  individualAwards: Award[]
  phase: GamePhase
  currentDecision: Decision | null
  currentEvent: GameEvent | null
  ageIndex: number
  pendingOvrModifier: number
  pendingReducedChampionship: boolean
  slowerDecayActive: boolean
  isRetired: boolean
}
