import type { GameState, TrophyName } from '../types'
import TeamLogo from './TeamLogo'
import OvrBadge from './OvrBadge'
import TrophyIcon from './TrophyIcon'
import FlagIcon from './FlagIcon'

interface SummaryProps {
  state: GameState
  onRestart: () => void
}

interface TeamAggregate {
  teamId: string
  gp: number
  pts: number
  reb: number
  ast: number
  trophies: string[]
}

export default function Summary({ state, onRestart }: SummaryProps) {
  const careerPpg = state.totalGP > 0 ? state.totalPTS / state.totalGP : 0
  const careerRpg = state.totalGP > 0 ? state.totalREB / state.totalGP : 0
  const careerApg = state.totalGP > 0 ? state.totalAST / state.totalGP : 0

  const byTeam = new Map<string, TeamAggregate>()
  for (const period of state.careerHistory) {
    const existing = byTeam.get(period.team.id)
    const pts = Math.round(period.gp * period.ppg)
    if (existing) {
      existing.gp += period.gp
      existing.pts += pts
      existing.trophies.push(...period.trophies)
    } else {
      byTeam.set(period.team.id, {
        teamId: period.team.id,
        gp: period.gp,
        pts,
        reb: Math.round(period.gp * period.rpg),
        ast: Math.round(period.gp * period.apg),
        trophies: [...period.trophies],
      })
    }
  }

  const teamRows = state.careerHistory
    .filter((p, idx, arr) => arr.findIndex((x) => x.team.id === p.team.id) === idx)
    .map((p) => ({ team: p.team, agg: byTeam.get(p.team.id)! }))

  return (
    <div className="min-h-screen bg-bgprimary text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-gray-500 text-xs font-bold tracking-[0.3em] uppercase mb-2">
          Carrera finalizada
        </p>
        <h1 className="text-center text-3xl font-black mb-8">
          HOOPERO<span className="text-accent">.</span>
        </h1>

        <div className="bg-bgcard border border-gray-800 rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <OvrBadge ovr={state.peakOvr} size={72} />
              <div>
                <div className="text-2xl font-black">
                  {state.player.lastName.toUpperCase()} #{state.player.number}
                </div>
                <div className="text-gray-500 text-sm flex items-center gap-1.5 flex-wrap">
                  <span>{state.player.position} ·</span>
                  <FlagIcon code={state.player.code} name={state.player.nationality} className="inline-block" />
                  <span>{state.player.nationality}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-wide text-gray-500">OVR Pico</div>
              <div className="text-3xl font-black text-yellow-300">{state.peakOvr}</div>
            </div>
          </div>

          {state.individualAwards.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {state.individualAwards.map((award) => (
                <span
                  key={award.name}
                  className="bg-orange-950/40 border border-accentdim text-accent text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5"
                >
                  <TrophyIcon trophy={award.name} size={16} />
                  {award.name}
                  {award.count > 1 ? ` ×${award.count}` : ''}
                </span>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            <SummaryStat label="Mejor contrato" value={`$${state.peakContract.toFixed(1)}M`} />
            <SummaryStat label="PJ total" value={`${state.totalGP}`} />
            <SummaryStat label="PPG" value={careerPpg.toFixed(1)} />
            <SummaryStat label="RPG / APG" value={`${careerRpg.toFixed(1)} / ${careerApg.toFixed(1)}`} />
          </div>

          {state.nationalTeam.active && (
            <div className="mt-6 border-t border-gray-800 pt-4">
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2 flex items-center gap-1.5">
                <span>Selección {state.nationalTeam.country}</span>
                <FlagIcon code={state.nationalTeam.code} name={state.nationalTeam.country} className="inline-block" />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                <span>PJ: {state.nationalTeam.gp}</span>
                <span>PPG: {state.nationalTeam.ppg.toFixed(1)}</span>
                <span>APG: {state.nationalTeam.apg.toFixed(1)}</span>
                <span className="flex items-center gap-1">
                  {state.nationalTeam.trophies.map((t, i) => (
                    <TrophyIcon key={i} trophy={t} size={20} />
                  ))}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {teamRows.map(({ team, agg }) => (
            <div
              key={team.id}
              className="rounded-xl border border-gray-800 p-4"
              style={{
                background: `linear-gradient(135deg, ${team.color}22, #111111)`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <TeamLogo team={team} size={32} />
                <span className="font-bold text-sm truncate">{team.name}</span>
              </div>
              <div className="text-xs text-gray-400 flex gap-3 mb-2">
                <span>PJ {agg.gp}</span>
                <span>PPG {agg.gp > 0 ? (agg.pts / agg.gp).toFixed(1) : '0.0'}</span>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {agg.trophies.length > 0
                  ? agg.trophies.map((t, i) => <TrophyIcon key={i} trophy={t as TrophyName} size={18} />)
                  : <span className="text-gray-700 text-xs">Sin trofeos</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onRestart}
            className="bg-accent hover:bg-orange-600 transition-colors text-white font-bold px-8 py-4 rounded-full text-lg"
          >
            Volver a jugar
          </button>
        </div>
      </div>
    </div>
  )
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[#161616] rounded-lg px-3 py-2">
      <div className="text-[10px] uppercase tracking-wide text-gray-500">{label}</div>
      <div className="font-bold">{value}</div>
    </div>
  )
}
