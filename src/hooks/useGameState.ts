import { useState } from 'react'
import type {
  GameState,
  Player,
  Team,
  TeamOption,
  DecisionKind,
  EventEffect,
  EventOption,
  PendingCelebration,
  CelebrationGroup,
} from '../types'
import {
  AGES_BY_MODE,
  buildDecision,
  calculatePeriod,
  resolveEventTeamOption,
  rollEvent,
  shouldOfferGLeague,
  computeIndividualAwards,
  randInt,
} from '../engine/gameEngine'
import { CELEBRATION_ORDER } from '../data/trophies'

const INITIAL_OVR = 61

function createInitialState(player: Player): GameState {
  const ages = AGES_BY_MODE[player.mode]
  const firstAge = ages[0]
  const decision = buildDecision('draft', player.lastName, null, firstAge, INITIAL_OVR, false)

  return {
    player,
    currentAge: firstAge,
    currentTeam: null,
    currentOvr: INITIAL_OVR,
    peakOvr: INITIAL_OVR,
    currentContract: 0,
    peakContract: 0,
    totalGP: 0,
    totalPTS: 0,
    totalREB: 0,
    totalAST: 0,
    careerHistory: [],
    nationalTeam: {
      active: false,
      country: player.nationality,
      flag: player.flag,
      code: player.code,
      gp: 0,
      totalPts: 0,
      ppg: 0,
      apg: 0,
      trophies: [],
    },
    individualAwards: [],
    phase: 'decision',
    currentDecision: decision,
    currentEvent: null,
    ageIndex: 0,
    isRetired: false,
    pendingCelebrations: [],
  }
}

function simulateNationalTeamStint(state: GameState, ppg: number, apg: number, ovr: number) {
  if (!state.nationalTeam.active) return state.nationalTeam
  if (Math.random() >= 0.5) return state.nationalTeam

  const stintGp = randInt(4, 12)
  const stintPts = Math.round(stintGp * ppg * 0.85)
  const newGp = state.nationalTeam.gp + stintGp
  const newTotalPts = state.nationalTeam.totalPts + stintPts
  const newApgAccum = state.nationalTeam.apg * state.nationalTeam.gp + apg * 0.85 * stintGp

  const trophies = [...state.nationalTeam.trophies]
  const roll = Math.random()
  if (ovr >= 88 && roll < 0.1) trophies.push('Olympic Gold')
  else if (ovr >= 82 && roll < 0.25) trophies.push('Olympic Silver')
  else if (ovr >= 76 && roll < 0.4) trophies.push('Olympic Bronze')
  else if (roll < 0.5) trophies.push('FIBA World Cup')

  return {
    ...state.nationalTeam,
    gp: newGp,
    totalPts: newTotalPts,
    ppg: newGp > 0 ? Math.round((newTotalPts / newGp) * 10) / 10 : 0,
    apg: newGp > 0 ? Math.round((newApgAccum / newGp) * 10) / 10 : 0,
    trophies,
  }
}

function nextDecisionKind(ovr: number, currentTeam: GameState['currentTeam']): DecisionKind {
  if (shouldOfferGLeague(ovr, currentTeam)) return 'gleague'
  return 'market'
}

// Computes the outcome of a period (team + effect), appends it to history,
// and decides the single phase — 'event' or 'decision', never both — for
// the period that follows. Shared by chooseOption (market path, no event)
// and resolveEvent (event path, which already picked the team itself).
function finalizePeriod(
  prev: GameState,
  team: Team,
  contractType: string,
  contractValue: number,
  eventEffect: EventEffect | null,
  eventId: string | null
): GameState {
  const ages = AGES_BY_MODE[prev.player.mode]
  const age = ages[prev.ageIndex]
  const isLastAge = prev.ageIndex === ages.length - 1
  const isFirstPeriod = prev.careerHistory.length === 0

  const period = calculatePeriod(
    team,
    contractType,
    contractValue,
    age,
    isLastAge ? age : ages[prev.ageIndex + 1],
    prev.currentOvr,
    prev.player.mode,
    prev.player.position,
    isFirstPeriod,
    eventEffect,
    eventId
  )

  const pts = Math.round(period.gp * period.ppg)
  const reb = Math.round(period.gp * period.rpg)
  const ast = Math.round(period.gp * period.apg)

  const careerHistory = [...prev.careerHistory, period]
  const nationalTeam = simulateNationalTeamStint(
    { ...prev, careerHistory },
    period.ppg,
    period.apg,
    period.ovr
  )

  // Only the celebration-worthy trophies from THIS period trigger an
  // overlay; "first time" compares against every earlier period so a
  // repeat All-Star selection gets a different phrase than the first one.
  const newCelebrations: PendingCelebration[] = CELEBRATION_ORDER.filter((t) => period.trophies.includes(t)).map(
    (trophy) => ({
      trophy,
      isFirstTime: !prev.careerHistory.some((p) => p.trophies.includes(trophy)),
    })
  )

  const nextState: GameState = {
    ...prev,
    currentTeam: period.team,
    currentOvr: period.ovr,
    peakOvr: Math.max(prev.peakOvr, period.ovr),
    currentContract: period.contractValue,
    peakContract: Math.max(prev.peakContract, period.contractValue),
    totalGP: prev.totalGP + period.gp,
    totalPTS: prev.totalPTS + pts,
    totalREB: prev.totalREB + reb,
    totalAST: prev.totalAST + ast,
    careerHistory,
    nationalTeam,
    currentAge: age,
    pendingCelebrations:
      newCelebrations.length > 0
        ? [...prev.pendingCelebrations, { id: careerHistory.length, items: newCelebrations }]
        : prev.pendingCelebrations,
  }

  if (isLastAge) {
    return {
      ...nextState,
      phase: 'summary',
      currentDecision: null,
      currentEvent: null,
      isRetired: true,
      individualAwards: computeIndividualAwards(careerHistory, Math.max(prev.peakOvr, period.ovr)),
    }
  }

  const newAgeIndex = prev.ageIndex + 1
  const skipEvent = careerHistory.length <= 1
  const event = skipEvent ? null : rollEvent(nextState)

  if (event) {
    return {
      ...nextState,
      ageIndex: newAgeIndex,
      phase: 'event',
      currentEvent: event,
      currentDecision: null,
    }
  }

  const kind = nextDecisionKind(period.ovr, period.team)
  const decision = buildDecision(
    kind,
    prev.player.lastName,
    period.team,
    ages[newAgeIndex],
    period.ovr,
    false,
    0,
    period.contractValue
  )

  return {
    ...nextState,
    ageIndex: newAgeIndex,
    phase: 'decision',
    currentDecision: decision,
    currentEvent: null,
  }
}

export function useGameState() {
  const [state, setState] = useState<GameState | null>(null)

  function startGame(player: Player) {
    setState(createInitialState(player))
  }

  function chooseOption(option: TeamOption) {
    setState((prev) => {
      if (!prev) return prev
      return finalizePeriod(prev, option.team, option.contractType, option.contractValue, null, null)
    })
  }

  // The event IS the period's only decision: it resolves the team (current
  // team, or an auto-picked one if the effect forces a change) and the
  // period is calculated immediately — no market screen follows.
  function resolveEvent(chosenOption: EventOption) {
    setState((prev) => {
      if (!prev || !prev.currentEvent || !prev.currentTeam) return prev

      const eventId = prev.currentEvent.id
      const effect = chosenOption.apply()
      const ages = AGES_BY_MODE[prev.player.mode]
      const age = ages[prev.ageIndex]

      const teamOption = resolveEventTeamOption(
        prev.player.lastName,
        prev.currentTeam,
        age,
        prev.currentOvr,
        !!effect.forcedTeamChange,
        effect.contractBonus ?? 0,
        prev.currentContract
      )

      const prevWithNationalTeam = effect.activateNationalTeam
        ? { ...prev, nationalTeam: { ...prev.nationalTeam, active: true } }
        : prev

      return finalizePeriod(
        prevWithNationalTeam,
        teamOption.team,
        teamOption.contractType,
        teamOption.contractValue,
        effect,
        eventId
      )
    })
  }

  function dismissCelebration() {
    setState((prev) => {
      if (!prev || prev.pendingCelebrations.length === 0) return prev
      return { ...prev, pendingCelebrations: prev.pendingCelebrations.slice(1) }
    })
  }

  function reset() {
    setState(null)
  }

  return { state, startGame, chooseOption, resolveEvent, dismissCelebration, reset }
}
