import { useState } from 'react'
import type {
  GameState,
  Player,
  TeamOption,
  DecisionKind,
  EventOption,
} from '../types'
import {
  AGES_BY_MODE,
  buildDecision,
  calculatePeriod,
  rollEvent,
  shouldOfferGLeague,
  computeIndividualAwards,
  randInt,
} from '../engine/gameEngine'

const INITIAL_OVR = 61

function createInitialState(player: Player): GameState {
  const ages = AGES_BY_MODE[player.mode]
  const firstAge = ages[0]
  const decision = buildDecision('draft', player.lastName, null, firstAge, INITIAL_OVR, false, false, false)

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
    pendingOvrModifier: 0,
    pendingReducedChampionship: false,
    slowerDecayActive: false,
    isRetired: false,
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

export function useGameState() {
  const [state, setState] = useState<GameState | null>(null)

  function startGame(player: Player) {
    setState(createInitialState(player))
  }

  function chooseOption(option: TeamOption) {
    setState((prev) => {
      if (!prev) return prev
      const ages = AGES_BY_MODE[prev.player.mode]
      const age = ages[prev.ageIndex]
      const isLastAge = prev.ageIndex === ages.length - 1
      const isFirstPeriod = prev.careerHistory.length === 0

      const period = calculatePeriod(
        option.team,
        option.contractType,
        option.contractValue,
        age,
        isLastAge ? age : ages[prev.ageIndex + 1],
        prev.currentOvr,
        prev.player.mode,
        prev.player.position,
        prev.slowerDecayActive,
        prev.pendingOvrModifier,
        isFirstPeriod,
        prev.pendingReducedChampionship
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
        pendingOvrModifier: 0,
        pendingReducedChampionship: false,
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
        false,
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
    })
  }

  function resolveEvent(chosenOption: EventOption) {
    setState((prev) => {
      if (!prev || !prev.currentEvent) return prev

      const result = chosenOption.apply({ ovr: prev.currentOvr, age: prev.currentAge })

      let careerHistory = prev.careerHistory
      let totalGP = prev.totalGP
      let totalPTS = prev.totalPTS
      let totalREB = prev.totalREB
      let totalAST = prev.totalAST

      if (result.currentPeriodGpModifier && careerHistory.length > 0) {
        const last = careerHistory[careerHistory.length - 1]
        const newGp = Math.max(0, Math.round(last.gp * (1 + result.currentPeriodGpModifier)))
        const gpDiff = newGp - last.gp
        totalGP += gpDiff
        totalPTS += Math.round(gpDiff * last.ppg)
        totalREB += Math.round(gpDiff * last.rpg)
        totalAST += Math.round(gpDiff * last.apg)
        careerHistory = [
          ...careerHistory.slice(0, -1),
          { ...last, gp: newGp },
        ]
      }

      const slowerDecayActive = prev.slowerDecayActive || !!result.slowerDecay
      const nationalTeam = result.activateNationalTeam
        ? { ...prev.nationalTeam, active: true }
        : prev.nationalTeam

      const contractBonus = result.contractBonus ?? 0
      const ages = AGES_BY_MODE[prev.player.mode]
      const decision = buildDecision(
        nextDecisionKind(prev.currentOvr, prev.currentTeam),
        prev.player.lastName,
        prev.currentTeam,
        ages[prev.ageIndex],
        prev.currentOvr,
        !!result.extraDraftOption,
        !!result.forceSuperteam,
        !!result.forceEurope,
        contractBonus,
        prev.currentContract
      )

      return {
        ...prev,
        careerHistory,
        totalGP,
        totalPTS,
        totalREB,
        totalAST,
        pendingOvrModifier: prev.pendingOvrModifier + (result.nextOvrModifier ?? 0),
        pendingReducedChampionship: prev.pendingReducedChampionship || !!result.reducedChampionshipChance,
        slowerDecayActive,
        nationalTeam,
        phase: 'decision',
        currentDecision: decision,
        currentEvent: null,
      }
    })
  }

  function reset() {
    setState(null)
  }

  return { state, startGame, chooseOption, resolveEvent, reset }
}
