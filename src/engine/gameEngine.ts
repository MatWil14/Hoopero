import type {
  Position,
  Mode,
  Team,
  TeamOption,
  Decision,
  DecisionKind,
  Trophy,
  GameState,
  GameEvent,
  CareerPeriod,
  Award,
} from '../types'
import { NBA_TEAMS, MINOR_TEAMS } from '../data/teams'
import { BASE_STATS } from '../data/positions'
import { GAME_EVENTS } from '../data/events'

// ---------- random helpers ----------

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function randFloat(min: number, max: number, decimals = 1): number {
  const v = Math.random() * (max - min) + min
  const factor = Math.pow(10, decimals)
  return Math.round(v * factor) / factor
}

function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)]
}

function sampleDistinct<T>(arr: T[], n: number): T[] {
  const pool = [...arr]
  const result: T[] = []
  while (result.length < n && pool.length > 0) {
    const idx = randInt(0, pool.length - 1)
    result.push(pool.splice(idx, 1)[0])
  }
  return result
}

function weightedSample<T>(items: { item: T; weight: number }[], n: number): T[] {
  const pool = [...items]
  const result: T[] = []
  while (result.length < n && pool.length > 0) {
    const total = pool.reduce((s, x) => s + x.weight, 0)
    let r = Math.random() * total
    let idx = 0
    for (; idx < pool.length; idx++) {
      r -= pool[idx].weight
      if (r <= 0) break
    }
    idx = Math.min(idx, pool.length - 1)
    result.push(pool.splice(idx, 1)[0].item)
  }
  return result
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

// ---------- ages by mode ----------

export const AGES_BY_MODE: Record<Mode, number[]> = {
  expres: [18, 21, 24, 27, 30, 33, 36],
  normal: [18, 20, 22, 24, 26, 28, 30, 32, 34, 36],
  intenso: Array.from({ length: 19 }, (_, i) => 18 + i),
}

export const GAP_YEARS_BY_MODE: Record<Mode, number> = {
  expres: 3,
  normal: 2,
  intenso: 1,
}

// ---------- OVR growth ----------

export function calculateOvrGrowth(
  prevOvr: number,
  age: number,
  team: Team,
  slowerDecay: boolean,
  pendingModifier: number
): number {
  let delta = 0
  if (age < 27) {
    if (team.type === 'nba') delta = randInt(12, 18)
    else if (team.type === 'gleague') delta = randInt(6, 10)
    else delta = randInt(8, 14)
  } else if (age < 30) {
    delta = randInt(-2, 2)
  } else if (age < 33) {
    delta = slowerDecay ? -randInt(1, 3) : -randInt(3, 6)
  } else {
    delta = slowerDecay ? -randInt(2, 4) : -randInt(5, 10)
  }

  const next = prevOvr + delta + pendingModifier
  return clamp(Math.round(next), 55, 99)
}

// ---------- GP calc ----------

const GP_RANGES: Record<Mode, Record<string, [number, number]>> = {
  expres: {
    'NBA Roster': [180, 246],
    'Two-Way Contract': [80, 120],
    'G League': [100, 150],
    Europa: [130, 190],
  },
  normal: {
    'NBA Roster': [120, 164],
    'Two-Way Contract': [55, 80],
    'G League': [66, 100],
    Europa: [85, 125],
  },
  intenso: {
    'NBA Roster': [60, 82],
    'Two-Way Contract': [28, 50],
    'G League': [33, 50],
    Europa: [45, 65],
  },
}

export function calculateGP(mode: Mode, contractType: string): number {
  const range = GP_RANGES[mode][contractType] ?? GP_RANGES[mode]['NBA Roster']
  return randInt(range[0], range[1])
}

// ---------- scoring stats ----------

function percentileForOvr(ovr: number): number {
  if (ovr <= 70) return 0.25
  if (ovr <= 80) return 0.5
  if (ovr <= 90) return 0.75
  return 0.92
}

export function calculatePositionStats(position: Position, ovr: number) {
  const base = BASE_STATS[position]
  const t = percentileForOvr(ovr)
  const jitter = () => randFloat(-0.06, 0.06, 3)

  const val = (range: [number, number]) => {
    const raw = range[0] + (range[1] - range[0]) * (t + jitter())
    return Math.round(clamp(raw, range[0] * 0.7, range[1] * 1.05) * 10) / 10
  }

  return {
    ppg: val(base.ppg),
    rpg: val(base.rpg),
    apg: val(base.apg),
  }
}

// ---------- contract calc ----------

export function calculateContract(age: number, ovr: number, teamType: Team['type']): number {
  let value: number
  if (teamType === 'gleague') {
    value = randFloat(1, 3)
  } else if (teamType === 'europe') {
    value = randFloat(4, 12)
  } else if (age === 18) {
    value = randFloat(2, 5)
  } else if (ovr <= 70) {
    value = randFloat(3, 8)
  } else if (ovr <= 80) {
    value = randFloat(8, 20)
  } else if (ovr <= 90) {
    value = randFloat(20, 40)
  } else if (ovr <= 95) {
    value = randFloat(40, 60)
  } else {
    value = randFloat(60, 80)
  }
  return Math.round(value * 10) / 10
}

// ---------- trophies ----------

export function checkTrophies(
  ovr: number,
  position: Position,
  isFirstPeriod: boolean,
  reducedChampionship: boolean
): Trophy[] {
  const trophies: Trophy[] = []

  const champChance = (ovr >= 90 ? 0.35 : ovr >= 85 ? 0.18 : 0.08) * (reducedChampionship ? 0.5 : 1)
  const wonChampionship = Math.random() < champChance
  if (wonChampionship) trophies.push('NBA Championship')

  const allStarChance = ovr >= 85 ? 0.7 : ovr >= 78 ? 0.4 : 0.1
  if (Math.random() < allStarChance) trophies.push('All-Star')

  const allNbaChance = ovr >= 88 ? 0.6 : ovr >= 82 ? 0.3 : 0.05
  if (Math.random() < allNbaChance) trophies.push('All-NBA Team')

  const mvpChance = ovr >= 94 ? 0.3 : ovr >= 90 ? 0.1 : 0
  if (Math.random() < mvpChance) trophies.push('MVP')

  if (wonChampionship) {
    const fmvpChance = ovr >= 90 ? 0.45 : 0.2
    if (Math.random() < fmvpChance) trophies.push('Finals MVP')
  }

  const scoringChance = (position === 'SG' || position === 'SF') && ovr >= 88 ? 0.3 : 0
  if (Math.random() < scoringChance) trophies.push('Scoring Title')

  const dpoyChance = (position === 'C' || position === 'PF') && ovr >= 85 ? 0.2 : 0
  if (Math.random() < dpoyChance) trophies.push('DPOY')

  if (isFirstPeriod) {
    const royChance = ovr >= 72 ? 0.5 : 0.15
    if (Math.random() < royChance) trophies.push('ROY')
  }

  return trophies
}

// ---------- team options ----------

function buildOption(
  team: Team,
  contractType: string,
  age: number,
  ovr: number,
  contractBonus = 0,
  extra: Partial<TeamOption> = {}
): TeamOption {
  return {
    team,
    contractType,
    contractValue: Math.round((calculateContract(age, ovr, team.type) + contractBonus) * 10) / 10,
    ...extra,
  }
}

function contractTypeForTier(team: Team): string {
  if (team.type !== 'nba') return team.type === 'gleague' ? 'G League' : 'Europa'
  return team.tier === 'rebuild' ? 'Two-Way Contract' : 'NBA Roster'
}

export function buildDraftDecision(lastName: string, age: number, ovr: number, contractBonus = 0): Decision {
  const rebuildTeams = NBA_TEAMS.filter((t) => t.tier === 'rebuild')
  const midTeams = NBA_TEAMS.filter((t) => t.tier === 'mid')
  const eliteTeams = NBA_TEAMS.filter((t) => t.tier === 'elite')

  const rebuild = pick(rebuildTeams)
  const mid = pick(midTeams)
  const elite = pick(eliteTeams)

  const options: TeamOption[] = [
    buildOption(elite, 'NBA Roster', age, ovr, contractBonus),
    buildOption(mid, 'NBA Roster', age, ovr, contractBonus),
    buildOption(rebuild, 'Two-Way Contract', age, ovr, contractBonus),
  ]

  return {
    kind: 'draft',
    title: 'OFERTA DE DRAFT',
    subtitle: `Tres equipos quieren ficharte. Elegí con quién arranca la carrera de ${lastName || 'tu jugador'}.`,
    options,
  }
}

export function buildMarketDecision(
  lastName: string,
  currentTeam: Team,
  age: number,
  ovr: number,
  extraOption: boolean,
  forceSuperteam: boolean,
  forceEurope: boolean,
  contractBonus = 0
): Decision {
  const options: TeamOption[] = []

  if (forceEurope) {
    const europeTeams = sampleDistinct(
      MINOR_TEAMS.filter((t) => t.type === 'europe'),
      2
    )
    for (const t of europeTeams) options.push(buildOption(t, 'Europa', age, ovr, contractBonus))
    options.push(buildOption(currentTeam, contractTypeForTier(currentTeam), age, ovr, contractBonus, { isStay: true }))
    return {
      kind: 'market',
      title: 'MERCADO DE PASES',
      subtitle: `Llegaron ofertas desde Europa después de tu último tramo, ${lastName || 'jugador'}.`,
      options,
    }
  }

  if (forceSuperteam) {
    const eliteTeams = NBA_TEAMS.filter((t) => t.tier === 'elite' && t.id !== currentTeam.id)
    const superteam = pick(eliteTeams)
    options.push(buildOption(superteam, 'NBA Roster', age, ovr, contractBonus, { isSuperteamForced: true }))
  }

  const excludeIds = new Set([currentTeam.id, ...options.map((o) => o.team.id)])
  const availableNba = NBA_TEAMS.filter((t) => !excludeIds.has(t.id))

  const weighted = availableNba.map((t) => ({
    item: t,
    weight:
      t.tier === 'elite'
        ? ovr >= 85
          ? 3
          : ovr >= 75
          ? 2
          : 1
        : t.tier === 'mid'
        ? 2
        : ovr <= 75
        ? 2
        : 1,
  }))

  const needed = (extraOption ? 3 : 2) - options.length
  const declining = age >= 33 && Math.random() < 0.4

  let picks: Team[] = []
  if (declining && needed > 0) {
    const minorPick = pick(MINOR_TEAMS)
    picks = [minorPick, ...weightedSample(weighted, Math.max(0, needed - 1))]
  } else {
    picks = weightedSample(weighted, needed)
  }

  for (const t of picks) {
    options.push(buildOption(t, contractTypeForTier(t), age, ovr, contractBonus))
  }

  options.push(buildOption(currentTeam, contractTypeForTier(currentTeam), age, ovr, contractBonus, { isStay: true }))

  return {
    kind: 'market',
    title: 'MERCADO DE PASES',
    subtitle: `Llegaron ofertas después de tu último tramo. Podés aceptar una o quedarte en ${currentTeam.name}.`,
    options,
  }
}

export function buildGLeagueDecision(
  lastName: string,
  age: number,
  ovr: number,
  currentTeam: Team,
  contractBonus = 0
): Decision {
  const gleague = MINOR_TEAMS.find((t) => t.type === 'gleague')!
  const europe = pick(MINOR_TEAMS.filter((t) => t.type === 'europe'))

  const options: TeamOption[] = [
    buildOption(gleague, 'G League', age, ovr, contractBonus),
    buildOption(europe, 'Europa', age, ovr, contractBonus),
  ]

  if (ovr > 67) {
    const weakNba = pick(NBA_TEAMS.filter((t) => t.tier === 'rebuild'))
    options.push(buildOption(weakNba, 'Two-Way Contract', age, ovr, contractBonus))
  } else {
    const altEurope = pick(MINOR_TEAMS.filter((t) => t.type === 'europe' && t.id !== europe.id))
    options.push(buildOption(altEurope, 'Europa', age, ovr, contractBonus))
  }

  return {
    kind: 'gleague',
    title: 'OFERTA DE G LEAGUE',
    subtitle: `Tu rendimiento no convenció a los equipos NBA, ${lastName || 'jugador'}. Tenés una oferta de la G League y otra del exterior.`,
    options,
  }
}

export function buildDecision(
  kind: DecisionKind,
  lastName: string,
  currentTeam: Team | null,
  age: number,
  ovr: number,
  extraOption: boolean,
  forceSuperteam: boolean,
  forceEurope: boolean,
  contractBonus = 0
): Decision {
  if (kind === 'draft' || !currentTeam) return buildDraftDecision(lastName, age, ovr, contractBonus)
  if (kind === 'gleague') return buildGLeagueDecision(lastName, age, ovr, currentTeam, contractBonus)
  return buildMarketDecision(lastName, currentTeam, age, ovr, extraOption, forceSuperteam, forceEurope, contractBonus)
}

export function shouldOfferGLeague(ovr: number, currentTeam: Team | null): boolean {
  if (!currentTeam) return false
  if (currentTeam.type !== 'nba') return false
  if (ovr >= 70) return false
  return Math.random() < 0.4
}

// ---------- events ----------

export function rollEvent(state: GameState): GameEvent | null {
  if (Math.random() >= 0.35) return null
  const eligible = GAME_EVENTS.filter((e) => !e.isEligible || e.isEligible(state))
  if (eligible.length === 0) return null
  return pick(eligible)
}

// ---------- period calc ----------

export interface PeriodCalcResult {
  period: CareerPeriod
  isFirstPeriod: boolean
}

export function calculatePeriod(
  team: Team,
  contractType: string,
  contractValue: number,
  age: number,
  ageEnd: number,
  prevOvr: number,
  mode: Mode,
  position: Position,
  slowerDecay: boolean,
  pendingOvrModifier: number,
  isFirstPeriod: boolean,
  reducedChampionship: boolean
): CareerPeriod {
  const ovr = calculateOvrGrowth(prevOvr, age, team, slowerDecay, pendingOvrModifier)
  const gp = calculateGP(mode, contractType)
  const { ppg, rpg, apg } = calculatePositionStats(position, ovr)
  const trophies = checkTrophies(ovr, position, isFirstPeriod, reducedChampionship)

  return {
    age,
    ageEnd,
    team,
    contractType,
    contractValue,
    ovr,
    gp,
    ppg,
    rpg,
    apg,
    trophies,
    isNationalTeam: false,
  }
}

// ---------- career awards ----------

export function computeIndividualAwards(careerHistory: CareerPeriod[], peakOvr: number): Award[] {
  const counts = new Map<Trophy, number>()
  for (const period of careerHistory) {
    for (const trophy of period.trophies) {
      counts.set(trophy, (counts.get(trophy) ?? 0) + 1)
    }
  }

  const nbaPeriods = careerHistory.filter((p) => p.team.type === 'nba').length
  if (peakOvr >= 90 && nbaPeriods >= 5) {
    counts.set('Hall of Fame', 1)
  }

  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
}
