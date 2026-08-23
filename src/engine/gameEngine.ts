import type {
  Position,
  Mode,
  Team,
  Tier,
  TeamOption,
  Decision,
  DecisionKind,
  Trophy,
  GameState,
  GameEvent,
  EventEffect,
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

function lerp(min: number, max: number, t: number): number {
  return min + (max - min) * t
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

type OvrArc = 'peak' | 'decline' | 'rookie' | 'established'

// Rolls a season "arc" for the player's OVR: peak plateau, age decline,
// high-variance rookie development, or an established-career season.
function rollOvrDelta(currentOvr: number, age: number): { delta: number; arc: OvrArc } {
  const roll = Math.random()
  let delta: number
  let arc: OvrArc

  if (currentOvr >= 97) {
    arc = 'peak'
    delta = roll < 0.4 ? -1 : roll < 0.8 ? 0 : 1
  } else if (age >= 32) {
    arc = 'decline'
    delta = -(1 + Math.floor(Math.random() * 4))
  } else if (currentOvr < 70) {
    arc = 'rookie'
    if (roll < 0.1) delta = 3 + Math.floor(Math.random() * 3)
    else if (roll < 0.45) delta = 7 + Math.floor(Math.random() * 5)
    else if (roll < 0.8) delta = 12 + Math.floor(Math.random() * 6)
    else delta = 18 + Math.floor(Math.random() * 6)
  } else {
    // Established career (age < 32, OVR 70-96): most seasons are small
    // moves, not another rookie-style leap — real primes plateau, some
    // seasons even dip. Big breakout jumps stay rare.
    arc = 'established'
    if (roll < 0.2) delta = -2 + Math.floor(Math.random() * 3) // -2..0, off year
    else if (roll < 0.55) delta = 1 + Math.floor(Math.random() * 4) // 1..4, normal
    else if (roll < 0.85) delta = 4 + Math.floor(Math.random() * 5) // 4..8, buena temporada
    else delta = 8 + Math.floor(Math.random() * 6) // 8..13, breakout

    // Taper positive growth as OVR approaches the ceiling, so most careers
    // plateau in the 80s/low-90s instead of everyone grinding to 99.
    if (delta > 0) {
      const taper = clamp((97 - currentOvr) / 30, 0.15, 1)
      delta = Math.round(delta * taper)
    }
  }

  return { delta, arc }
}

export function rollOvrGrowth(currentOvr: number, age: number): number {
  const { delta } = rollOvrDelta(currentOvr, age)
  return clamp(Math.round(currentOvr + delta), 55, 99)
}

export function calculateOvrGrowth(
  prevOvr: number,
  age: number,
  team: Team,
  slowerDecay: boolean,
  pendingModifier: number,
  mode: Mode
): number {
  const { delta: rawDelta, arc } = rollOvrDelta(prevOvr, age)
  let delta = rawDelta

  // rollOvrDelta's established/decline/peak arcs model one "normal"
  // (2-year) tramo. Modes with shorter tramos (e.g. intenso's 1-year gaps)
  // get more decision points per career, so each roll must move the needle
  // less — otherwise more tramos means faster, not just more granular,
  // career progression. The rookie breakout jump is left unscaled: it's
  // calibrated to feel right as a first-season leap regardless of mode.
  if (arc !== 'rookie') {
    const yearScale = GAP_YEARS_BY_MODE[mode] / GAP_YEARS_BY_MODE.normal
    delta = Math.round(delta * yearScale)
  }

  // G League / Europe develop and decline at a slower pace than the NBA
  if (team.type === 'gleague') delta = Math.round(delta * 0.6)
  else if (team.type === 'europe') delta = Math.round(delta * 0.85)

  if (slowerDecay && delta < 0) delta = Math.ceil(delta / 2)

  return clamp(Math.round(prevOvr + delta + pendingModifier), 55, 99)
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

// Hard ceiling on PPG per position — even at the highest OVR/noise roll,
// scoring stays below the real-world historical scoring-record range.
const PPG_MAX: Record<Position, number> = {
  PG: 26,
  SG: 28,
  SF: 26,
  PF: 22,
  C: 24,
}

// 0 at OVR 55, 1 at OVR 99, curved quadratically so growth is slow early
// and accelerates toward the top of the scale (rookies stay well below
// star-level averages; superstars separate from the pack).
export function calculatePositionStats(position: Position, ovr: number) {
  const base = BASE_STATS[position]
  const t = clamp((ovr - 55) / 44, 0, 1)
  const curve = t * t
  const noise = () => 0.85 + Math.random() * 0.3

  const val = (range: [number, number]) => Math.round(lerp(range[0], range[1], curve) * noise() * 10) / 10

  const ppgMax = PPG_MAX[position]
  const ppgRange: [number, number] = [Math.min(base.ppg[0], ppgMax), Math.min(base.ppg[1], ppgMax)]

  return {
    ppg: Math.min(val(ppgRange), ppgMax),
    rpg: val(base.rpg),
    apg: val(base.apg),
  }
}

// ---------- contract calc ----------

export function calculateContract(age: number, ovr: number, teamType: Team['type'], prevSalary?: number): number {
  let value: number
  if (teamType === 'gleague') {
    value = randFloat(1, 3)
  } else if (teamType === 'europe') {
    value = randFloat(4, 12)
  } else if (age === 18) {
    value = randFloat(2, 5)
  } else if (ovr < 70) {
    value = randFloat(1, 5)
  } else if (ovr < 75) {
    value = randFloat(5, 12)
  } else if (ovr < 80) {
    value = randFloat(10, 20)
  } else if (ovr < 85) {
    value = randFloat(18, 32)
  } else if (ovr < 90) {
    value = randFloat(28, 42)
  } else if (ovr < 95) {
    value = randFloat(38, 50)
  } else {
    value = randFloat(45, 55)
  }

  // Smooth year-to-year swings: a new offer can't fall more than $8M or
  // jump more than $15M relative to the player's previous salary.
  if (prevSalary !== undefined) {
    value = clamp(value, prevSalary - 8, prevSalary + 15)
  }

  return Math.round(value * 10) / 10
}

// ---------- trophies ----------

// Championships are rare: even a superstar needs a strong roster around
// them, so a team's real win total drags (or boosts) the odds directly.
// teamStrength ranges ~0.2-0.78 across real 2025-26 records; playerStrength
// normalizes OVR 60-100 to 0-1. The 0.45 scale keeps the best team + best
// player combo capped at a "reasonable" ceiling instead of a near-certainty.
export function calcChampionshipProb(ovr: number, teamWins: number): number {
  const teamStrength = clamp(teamWins / 82, 0, 1)
  const playerStrength = clamp((ovr - 60) / 40, 0, 1)
  const raw = teamStrength * 0.6 + playerStrength * 0.4
  return Math.min(0.45, raw * 0.45)
}

export function checkTrophies(
  ovr: number,
  position: Position,
  isFirstPeriod: boolean,
  champProbMultiplier: number,
  teamWins: number,
  stats: { ppg: number; rpg: number; apg: number },
  gp: number,
  maxGp: number
): Trophy[] {
  const trophies: Trophy[] = []

  const champChance = calcChampionshipProb(ovr, teamWins) * champProbMultiplier
  const wonChampionship = Math.random() < champChance
  if (wonChampionship) trophies.push('NBA Championship')

  // Positional stat floor: bigs qualify on rebounding, point guards on
  // assists, wings/guards on scoring — a low-usage big can't ride a raw
  // PPG number into the All-Star game.
  const allStarStatMet =
    position === 'C' || position === 'PF'
      ? stats.rpg >= 9
      : position === 'PG'
        ? stats.apg >= 8
        : stats.ppg >= 15
  const allStarEligible = ovr >= 80 && allStarStatMet && gp >= maxGp * 0.5
  const allStarChance = ovr >= 85 ? 0.7 : ovr >= 78 ? 0.4 : 0.1
  const madeAllStar = allStarEligible && Math.random() < allStarChance
  if (madeAllStar) trophies.push('All-Star')

  const allNbaEligible = ovr >= 85 && stats.ppg >= 18 && madeAllStar
  const allNbaChance = ovr >= 88 ? 0.6 : ovr >= 82 ? 0.3 : 0.05
  if (allNbaEligible && Math.random() < allNbaChance) trophies.push('All-NBA Team')

  const mvpEligible = ovr >= 87 && stats.ppg >= 22 && gp >= maxGp * 0.6 && champChance >= 0.3
  const mvpChance = ovr >= 94 ? 0.3 : ovr >= 90 ? 0.1 : 0
  if (mvpEligible && Math.random() < mvpChance) trophies.push('MVP')

  if (wonChampionship && stats.ppg >= 20 && ovr >= 83) {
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
  extra: Partial<TeamOption> = {},
  prevSalary?: number
): TeamOption {
  return {
    team,
    contractType,
    contractValue: Math.round((calculateContract(age, ovr, team.type, prevSalary) + contractBonus) * 10) / 10,
    ...extra,
  }
}

// G League/Europe fall back to their manual tier since they have no real
// NBA win-loss record to derive strength from.
function getTeamTier(team: Team): Tier {
  if (team.tier) return team.tier
  if (team.wins >= 50) return 'elite'
  if (team.wins >= 35) return 'mid'
  return 'rebuild'
}

// An NBA-caliber player (OVR >= 76) never signs a Two-Way, regardless of
// how weak the team is. Below that, only rebuilding teams offer Two-Way —
// mid/elite teams still offer a roster spot for depth.
function contractTypeForTier(team: Team, ovr: number): string {
  if (team.type !== 'nba') return team.type === 'gleague' ? 'G League' : 'Europa'
  if (ovr >= 76) return 'NBA Roster'
  return getTeamTier(team) === 'rebuild' ? 'Two-Way Contract' : 'NBA Roster'
}

// A weak team (wins < 35) only makes sense as an offer for a player who
// isn't yet a real difference-maker (OVR < 78); a contender (wins > 55)
// only realistically has a roster spot for a player good enough to help
// (OVR >= 75). Falls back to the unfiltered pool if nothing survives, so
// a pick() never runs on an empty array.
function filterTeamsForOvr(teams: Team[], ovr: number): Team[] {
  const filtered = teams.filter((t) => !((t.wins < 35 && ovr >= 78) || (t.wins > 55 && ovr < 75)))
  return filtered.length > 0 ? filtered : teams
}

export function buildDraftDecision(lastName: string, age: number, ovr: number, contractBonus = 0, prevSalary?: number): Decision {
  const rebuildTeams = filterTeamsForOvr(NBA_TEAMS.filter((t) => getTeamTier(t) === 'rebuild'), ovr)
  const midTeams = filterTeamsForOvr(NBA_TEAMS.filter((t) => getTeamTier(t) === 'mid'), ovr)
  const eliteTeams = filterTeamsForOvr(NBA_TEAMS.filter((t) => getTeamTier(t) === 'elite'), ovr)

  const rebuild = pick(rebuildTeams)
  const mid = pick(midTeams)
  const elite = pick(eliteTeams)

  const options: TeamOption[] = [
    buildOption(elite, 'NBA Roster', age, ovr, contractBonus, {}, prevSalary),
    buildOption(mid, 'NBA Roster', age, ovr, contractBonus, {}, prevSalary),
    buildOption(rebuild, 'Two-Way Contract', age, ovr, contractBonus, {}, prevSalary),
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
  forcedTeamChange: boolean,
  contractBonus = 0,
  prevSalary?: number
): Decision {
  const options: TeamOption[] = []

  const excludeIds = new Set([currentTeam.id])
  const availableNba = filterTeamsForOvr(NBA_TEAMS.filter((t) => !excludeIds.has(t.id)), ovr)

  const weighted = availableNba.map((t) => ({
    item: t,
    weight:
      getTeamTier(t) === 'elite'
        ? ovr >= 85
          ? 3
          : ovr >= 75
          ? 2
          : 1
        : getTeamTier(t) === 'mid'
        ? 2
        : ovr <= 75
        ? 2
        : 1,
  }))

  // A forced team change (e.g. after demanding a trade) drops the "stay"
  // option, so offer one extra alternative to keep the choice meaningful.
  const needed = forcedTeamChange ? 3 : 2
  const declining = age >= 33 && Math.random() < 0.4

  let picks: Team[] = []
  if (declining && needed > 0) {
    const minorPick = pick(MINOR_TEAMS)
    picks = [minorPick, ...weightedSample(weighted, Math.max(0, needed - 1))]
  } else {
    picks = weightedSample(weighted, needed)
  }

  for (const t of picks) {
    options.push(buildOption(t, contractTypeForTier(t, ovr), age, ovr, contractBonus, {}, prevSalary))
  }

  if (!forcedTeamChange) {
    options.push(buildOption(currentTeam, contractTypeForTier(currentTeam, ovr), age, ovr, contractBonus, { isStay: true }, prevSalary))
  }

  return {
    kind: 'market',
    title: 'MERCADO DE PASES',
    subtitle: forcedTeamChange
      ? `La salida de ${currentTeam.name} ya está decidida. Elegí tu próximo destino, ${lastName || 'jugador'}.`
      : `Llegaron ofertas después de tu último tramo. Podés aceptar una o quedarte en ${currentTeam.name}.`,
    options,
  }
}

// When an event's effect forces a team change, the swap is applied
// automatically as a consequence of the event — no market screen is shown.
// When it doesn't, the player simply keeps their current team/contract for
// the period the event covers. Either way this reuses buildMarketDecision's
// team-picking logic instead of duplicating it.
export function resolveEventTeamOption(
  lastName: string,
  currentTeam: Team,
  age: number,
  ovr: number,
  forcedTeamChange: boolean,
  contractBonus: number,
  prevSalary?: number
): TeamOption {
  const decision = buildMarketDecision(lastName, currentTeam, age, ovr, forcedTeamChange, contractBonus, prevSalary)
  if (forcedTeamChange) return pick(decision.options)
  return decision.options.find((o) => o.isStay) ?? decision.options[0]
}

export function buildGLeagueDecision(
  lastName: string,
  age: number,
  ovr: number,
  currentTeam: Team,
  contractBonus = 0,
  prevSalary?: number
): Decision {
  const gleague = MINOR_TEAMS.find((t) => t.type === 'gleague')!
  const europe = pick(MINOR_TEAMS.filter((t) => t.type === 'europe'))

  const options: TeamOption[] = [
    buildOption(gleague, 'G League', age, ovr, contractBonus, {}, prevSalary),
    buildOption(europe, 'Europa', age, ovr, contractBonus, {}, prevSalary),
  ]

  if (ovr > 67) {
    const weakNba = pick(filterTeamsForOvr(NBA_TEAMS.filter((t) => getTeamTier(t) === 'rebuild'), ovr))
    options.push(buildOption(weakNba, 'Two-Way Contract', age, ovr, contractBonus, {}, prevSalary))
  } else {
    const altEurope = pick(MINOR_TEAMS.filter((t) => t.type === 'europe' && t.id !== europe.id))
    options.push(buildOption(altEurope, 'Europa', age, ovr, contractBonus, {}, prevSalary))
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
  forcedTeamChange: boolean,
  contractBonus = 0,
  prevSalary?: number
): Decision {
  if (kind === 'draft' || !currentTeam) return buildDraftDecision(lastName, age, ovr, contractBonus, prevSalary)
  if (kind === 'gleague') return buildGLeagueDecision(lastName, age, ovr, currentTeam, contractBonus, prevSalary)
  return buildMarketDecision(lastName, currentTeam, age, ovr, forcedTeamChange, contractBonus, prevSalary)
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

// ---------- season narrative ----------

export function getSeasonNarrative(
  ovr: number,
  stats: { ppg: number; rpg: number; apg: number },
  wonChampionship: boolean,
  teamTier: Tier,
  gp: number,
  eventEffect: EventEffect | null
): string {
  // An active event effect takes priority over the generic tier narrative —
  // the player should see why their period looked the way it did.
  if (eventEffect?.pjMultiplier !== undefined && eventEffect.pjMultiplier < 0.8) {
    return `Una lesión te tuvo fuera varios meses. Jugaste solo ${gp} partidos.`
  }
  if (eventEffect?.ovrChange !== undefined && eventEffect.ovrChange < 0) {
    return `Fue un período difícil. Tu nivel bajó — ${stats.ppg} PPG.`
  }
  if (eventEffect?.champProbMultiplier !== undefined && eventEffect.champProbMultiplier < 1) {
    return `El equipo no funcionó como unidad. ${stats.ppg} puntos, sin química en el vestuario.`
  }

  if (wonChampionship) return `Temporada histórica. Campeonato conseguido, ${stats.ppg} PPG en playoffs.`
  if (ovr < 68) return `Temporada de adaptación. El ritmo NBA es otro nivel — ${stats.ppg} PPG, aprendiendo.`
  if (ovr < 75) return `En desarrollo. Cada partido te hace mejor. ${stats.ppg} puntos por noche.`
  if (ovr < 82) return `Consolidándote como titular. ${stats.ppg} PPG, el equipo cuenta con vos.`
  if (ovr < 88) {
    if (teamTier === 'rebuild') return `Temporada All-Star en un equipo en reconstrucción. ${stats.ppg} puntos, pero sin apoyo alrededor.`
    return `Temporada All-Star. Número entre los mejores de la liga, ${stats.ppg} puntos.`
  }
  if (ovr < 93) return `Nivel de élite. Candidato al MVP, ${stats.ppg} puntos, dominando la liga.`
  return `Leyenda en curso. ${stats.ppg} puntos por noche, uno de los mejores de todos los tiempos.`
}

// ---------- event feedback ----------

// Short, human-readable line describing what an event actually did to the
// period, so the timeline can show why a period looked the way it did.
// Ordered by how dramatic/legible the consequence is; falls back to the
// event's own title when the effect was cosmetic (e.g. both options no-op).
function getEventFeedback(eventId: string | null, effect: EventEffect | null, gp: number): string | null {
  if (!eventId || !effect) return null

  if (effect.forcedTeamChange) return 'Pediste el traspaso y cambiaste de equipo'
  if (effect.pjMultiplier !== undefined && effect.pjMultiplier < 0.6) return `Lesión: jugaste solo ${gp} partidos`
  if (effect.champProbMultiplier !== undefined && effect.champProbMultiplier < 0.5)
    return 'Los problemas internos hundieron las chances de campeonato'
  if (effect.ovrChange !== undefined && effect.ovrChange > 0) return `+${effect.ovrChange} OVR — el trabajo extra dio resultados`
  if (effect.ovrChange !== undefined && effect.ovrChange < 0) return `${effect.ovrChange} OVR — un período complicado`
  if (effect.champProbMultiplier !== undefined && effect.champProbMultiplier > 1)
    return 'El equipo mejoró sus chances de campeonato este período'
  if (effect.contractBonus !== undefined && effect.contractBonus > 0) return `+$${effect.contractBonus}M en el contrato`
  if (effect.contractBonus !== undefined && effect.contractBonus < 0) return `$${effect.contractBonus}M en el contrato`
  if (effect.activateNationalTeam) return 'Debutaste con la selección nacional'
  if (effect.pjMultiplier !== undefined && effect.pjMultiplier < 1) return `Menos protagonismo: jugaste ${gp} partidos`
  if (effect.pjMultiplier !== undefined && effect.pjMultiplier > 1) return `Más protagonismo: jugaste ${gp} partidos`

  const event = GAME_EVENTS.find((e) => e.id === eventId)
  return event ? `Evento: ${event.title}` : null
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
  isFirstPeriod: boolean,
  eventEffect: EventEffect | null,
  eventId: string | null = null
): CareerPeriod {
  // Decline/plateau checks in calculateOvrGrowth are keyed on age, so we
  // must feed it the age at the END of the tramo — otherwise a 3-year
  // Exprés tramo starting at 30 (ending at 33) never crosses the age-32
  // decline threshold.
  let ovr = calculateOvrGrowth(prevOvr, ageEnd, team, false, eventEffect?.ovrChange ?? 0, mode)
  if (isFirstPeriod) {
    // Cap the rookie-year jump so a first tramo never leaps more than +10
    // OVR, regardless of what the growth roll produced.
    ovr = Math.min(ovr, prevOvr + 10)
  }
  let gp = calculateGP(mode, contractType)
  if (eventEffect?.pjMultiplier !== undefined) {
    gp = Math.max(0, Math.round(gp * eventEffect.pjMultiplier))
  }
  const stats = calculatePositionStats(position, ovr)
  const { ppg, rpg, apg } = stats
  const maxGp = 82 * (ageEnd - age)
  const trophies = checkTrophies(ovr, position, isFirstPeriod, eventEffect?.champProbMultiplier ?? 1, team.wins, stats, gp, maxGp)
  const wonChampionship = trophies.includes('NBA Championship')
  const narrative = getSeasonNarrative(ovr, stats, wonChampionship, getTeamTier(team), gp, eventEffect)
  const eventFeedback = getEventFeedback(eventId, eventEffect, gp)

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
    narrative,
    isNationalTeam: false,
    eventId,
    eventFeedback,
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

  const championships = counts.get('NBA Championship') ?? 0
  const allStarSelections = counts.get('All-Star') ?? 0
  const totalGp = careerHistory.reduce((sum, p) => sum + p.gp, 0)
  const careerPpg = totalGp > 0 ? careerHistory.reduce((sum, p) => sum + p.ppg * p.gp, 0) / totalGp : 0

  const hallOfFameEligible =
    peakOvr >= 90 ||
    championships >= 2 ||
    allStarSelections >= 4 ||
    (careerPpg >= 18 && peakOvr >= 85)

  if (hallOfFameEligible) {
    counts.set('Hall of Fame', 1)
  }

  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
}
