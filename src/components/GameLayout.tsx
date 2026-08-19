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
    <div className="h-screen flex flex-col bg-bgprimary">
      <header className="border-b border-gray-900 px-6 py-3 shrink-0">
        <span className="text-xl font-black tracking-tight text-white">
          HOOPERO<span className="text-accent">.</span>
        </span>
      </header>
      <div className="flex-1 flex min-h-0">
        <div className="w-full md:w-[400px] shrink-0 border-r border-gray-900 h-full overflow-y-auto p-6">
          <div className="flex items-center gap-4 mb-6">
            <OvrBadge ovr={state.currentOvr} />
            <div className="min-w-0">
              <div className="text-white font-bold text-lg truncate">
                {state.player.lastName || 'Jugador'} #{state.player.number}
              </div>
              <div className="text-gray-500 text-sm flex items-center gap-1.5 flex-wrap">
                <span>{state.player.position} ·</span>
                <FlagIcon code={state.player.code} name={state.player.nationality} className="inline-block" />
                <span>{state.player.nationality} · {state.currentAge} años</span>
              </div>
              {state.currentTeam && (
                <div className="text-gray-400 text-sm mt-0.5">{state.currentTeam.name}</div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <StatBox label="Contrato" value={`$${state.currentContract.toFixed(1)}M`} />
            <StatBox label="OVR pico" value={`${state.peakOvr}`} />
            <StatBox label="PJ totales" value={`${state.totalGP}`} />
            <StatBox label="PPG carrera" value={careerPpg.toFixed(1)} />
            <StatBox label="RPG carrera" value={careerRpg.toFixed(1)} />
            <StatBox label="APG carrera" value={careerApg.toFixed(1)} />
          </div>

          <FadeSwitch contentKey={`${state.phase}:${state.ageIndex}:${state.currentEvent?.id ?? ''}:${state.currentDecision?.title ?? ''}`}>
            {children}
          </FadeSwitch>
        </div>

        <div className="flex-1 min-w-0 hidden md:block overflow-x-auto">
          <Timeline careerHistory={state.careerHistory} nextAge={nextAge} />
        </div>
      </div>
    </div>
  )
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bgcard border border-gray-800 rounded-lg px-3 py-2">
      <div className="text-[10px] uppercase tracking-wide text-gray-500">{label}</div>
      <div className="text-white font-bold">{value}</div>
    </div>
  )
}
