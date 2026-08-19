import type { ReactNode } from 'react'
import type { GameState } from '../types'
import OvrBadge from './OvrBadge'
import Timeline from './Timeline'
import FlagIcon from './FlagIcon'
import FadeSwitch from './FadeSwitch'
import { AGES_BY_MODE } from '../engine/gameEngine'

interface GameLayoutProps {
  state: GameState
  children: ReactNode
}

export default function GameLayout({ state, children }: GameLayoutProps) {
  const ages = AGES_BY_MODE[state.player.mode]
  const nextAge = state.phase === 'summary' ? null : ages[state.ageIndex]
  const careerPpg = state.totalGP > 0 ? state.totalPTS / state.totalGP : 0
  const careerRpg = state.totalGP > 0 ? state.totalREB / state.totalGP : 0
  const careerApg = state.totalGP > 0 ? state.totalAST / state.totalGP : 0

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-bgprimary">
      <header className="border-b border-gray-900 px-6 py-2 shrink-0">
        <span className="text-xl font-black tracking-tight text-white">
          HOOPERO<span className="text-accent">.</span>
        </span>
      </header>
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <div className="w-full md:w-[380px] shrink-0 border-r border-gray-900 h-full flex flex-col overflow-hidden p-4">
          <div className="flex items-center gap-3 mb-3 shrink-0">
            <OvrBadge ovr={state.currentOvr} />
            <div className="min-w-0">
              <div className="text-white font-bold text-base truncate">
                {state.player.lastName || 'Jugador'} #{state.player.number}
              </div>
              <div className="text-gray-500 text-xs flex items-center gap-1.5 flex-wrap">
                <span>{state.player.position} ·</span>
                <FlagIcon code={state.player.code} name={state.player.nationality} className="inline-block" />
                <span>{state.player.nationality} · {state.currentAge} años</span>
              </div>
              {state.currentTeam && (
                <div className="text-gray-400 text-xs mt-0.5 truncate">{state.currentTeam.name}</div>
              )}
            </div>
          </div>

          <div className="shrink-0 mb-3 leading-tight">
            <div className="text-sm">
              <span className="text-white font-bold">${state.currentContract.toFixed(1)}M</span>{' '}
              <span className="text-gray-500 text-xs">contrato</span>
              <span className="text-gray-700 mx-2">|</span>
              <span className="text-gray-500 text-xs">Peak OVR</span>{' '}
              <span className="text-accent font-bold">{state.peakOvr}</span>
            </div>
            <div className="text-sm mt-0.5">
              <span className="text-white font-bold">{state.totalGP}</span>{' '}
              <span className="text-gray-500 text-xs">PJ</span>
              <span className="text-gray-600 mx-1.5">·</span>
              <span className="text-white font-bold">{careerPpg.toFixed(1)}</span>{' '}
              <span className="text-gray-500 text-xs">PPG</span>
              <span className="text-gray-600 mx-1.5">·</span>
              <span className="text-white font-bold">{careerRpg.toFixed(1)}</span>{' '}
              <span className="text-gray-500 text-xs">RPG</span>
              <span className="text-gray-600 mx-1.5">·</span>
              <span className="text-white font-bold">{careerApg.toFixed(1)}</span>{' '}
              <span className="text-gray-500 text-xs">APG</span>
            </div>
          </div>

          <FadeSwitch contentKey={`${state.phase}:${state.ageIndex}:${state.currentEvent?.id ?? ''}:${state.currentDecision?.title ?? ''}`}>
            {children}
          </FadeSwitch>
        </div>

        <div className="flex-1 min-w-0 hidden md:block h-full overflow-auto">
          <Timeline careerHistory={state.careerHistory} nextAge={nextAge} />
        </div>
      </div>
    </div>
  )
}
