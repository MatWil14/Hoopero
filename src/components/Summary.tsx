import { useRef } from 'react'
import type { CareerPeriod, GameState, Team, Trophy } from '../types'
import TeamLogo from './TeamLogo'
import TrophyIcon from './TrophyIcon'
import FlagIcon from './FlagIcon'
import Timeline from './Timeline'

interface SummaryProps {
  state: GameState
  onRestart: () => void
}

interface TeamStint {
  team: Team
  ageStart: number
  ageEnd: number
  gp: number
  ppg: number
  rpg: number
  apg: number
  ovr: number
  trophies: Trophy[]
}

// Groups consecutive career periods spent at the same team into one stint.
// A player who leaves and later re-signs with the same team gets two
// separate stints, since the runs aren't consecutive.
function groupCareerByTeam(careerHistory: CareerPeriod[]): TeamStint[] {
  const runs: CareerPeriod[][] = []
  for (const period of careerHistory) {
    const lastRun = runs[runs.length - 1]
    const lastPeriod = lastRun?.[lastRun.length - 1]
    if (lastPeriod && lastPeriod.team.abbr === period.team.abbr && lastPeriod.team.name === period.team.name) {
      lastRun.push(period)
    } else {
      runs.push([period])
    }
  }

  return runs.map((periods) => {
    const gp = periods.reduce((sum, p) => sum + p.gp, 0)
    const ptsSum = periods.reduce((sum, p) => sum + p.ppg * p.gp, 0)
    const rebSum = periods.reduce((sum, p) => sum + p.rpg * p.gp, 0)
    const astSum = periods.reduce((sum, p) => sum + p.apg * p.gp, 0)
    const lastPeriod = periods[periods.length - 1]
    return {
      team: lastPeriod.team,
      ageStart: periods[0].age,
      ageEnd: lastPeriod.ageEnd,
      gp,
      ppg: gp > 0 ? ptsSum / gp : 0,
      rpg: gp > 0 ? rebSum / gp : 0,
      apg: gp > 0 ? astSum / gp : 0,
      ovr: lastPeriod.ovr,
      trophies: periods.flatMap((p) => p.trophies),
    }
  })
}

function legacyLine(peakOvr: number): string {
  if (peakOvr < 75) return 'Una carrera honesta. Diste todo lo que tenías.'
  if (peakOvr < 83) return 'Jugador sólido de NBA. Muchos equipos se acuerdan de vos.'
  if (peakOvr < 90) return 'All-Star de verdad. Tu nombre quedó en la historia de las franquicias.'
  if (peakOvr < 96) return 'Superestrella. Una generación entera creció viéndote jugar.'
  return 'Leyenda absoluta. Hay una estatua con tu nombre esperando.'
}

export default function Summary({ state, onRestart }: SummaryProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const careerPpg = state.totalGP > 0 ? state.totalPTS / state.totalGP : 0
  const careerRpg = state.totalGP > 0 ? state.totalREB / state.totalGP : 0
  const careerApg = state.totalGP > 0 ? state.totalAST / state.totalGP : 0
  const teamStints = groupCareerByTeam(state.careerHistory)

  function scrollToTimeline() {
    timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-bgprimary text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-gray-500 text-xs font-bold tracking-[0.3em] uppercase mb-2">
          Carrera finalizada
        </p>
        <h1 className="text-center text-3xl font-black mb-8">
          HOOPERO<span className="text-accent">.</span>
        </h1>

        {/* ---------- Header ---------- */}
        <div className="bg-bgcard border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div
                  className="flex items-center justify-center rounded-full border-[4px] border-yellow-400 text-yellow-300 font-black shadow-[0_0_20px_rgba(250,204,21,0.35)]"
                  style={{ width: 88, height: 88, fontSize: 30 }}
                >
                  {state.peakOvr}
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-[#1a1400] text-[9px] font-black uppercase tracking-wide px-2 py-0.5 rounded-full whitespace-nowrap">
                  OVR pico
                </div>
              </div>
              <div>
                <div className="text-3xl font-black leading-tight">
                  {state.player.lastName.toUpperCase()} #{state.player.number}
                </div>
                <div className="text-gray-500 text-sm flex items-center gap-1.5 flex-wrap mt-1">
                  <span>{state.player.position} ·</span>
                  <FlagIcon code={state.player.code} name={state.player.nationality} className="inline-block" />
                  <span>{state.player.nationality}</span>
                </div>
              </div>
            </div>

            {state.individualAwards.length > 0 && (
              <div className="sm:text-right">
                <div className="text-[10px] uppercase tracking-wide text-gray-500 mb-2">Premios individuales</div>
                <div className="flex flex-wrap sm:justify-end gap-2 max-w-xs">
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
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SummaryStat label="PJ" value={`${state.totalGP}`} />
            <SummaryStat label="PPG" value={careerPpg.toFixed(1)} />
            <SummaryStat label="Mejor contrato" value={`$${state.peakContract.toFixed(1)}M`} />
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

        {/* ---------- Team cards ---------- */}
        <div className="mb-4">
          <div className="text-xs uppercase tracking-wide text-gray-500 mb-3">Trayectoria</div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {teamStints.map((stint, idx) => (
              <div
                key={idx}
                className="w-56 shrink-0 rounded-xl border border-gray-800 p-4"
                style={{ background: `linear-gradient(160deg, ${stint.team.color}33, #111111 75%)` }}
              >
                <div className="flex flex-col items-center text-center gap-2 mb-3">
                  <TeamLogo team={stint.team} size={48} />
                  {stint.trophies.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap justify-center">
                      {stint.trophies.map((t, i) => (
                        <TrophyIcon key={i} trophy={t} size={16} />
                      ))}
                    </div>
                  )}
                </div>
                <div className="font-bold text-sm text-center truncate mb-1">{stint.team.name}</div>
                <div className="text-[11px] text-gray-500 text-center mb-3">
                  {stint.ageStart}–{stint.ageEnd} años
                </div>
                <div className="grid grid-cols-4 gap-1 text-center">
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase">PJ</div>
                    <div className="font-bold text-sm">{stint.gp}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase">PPG</div>
                    <div className="font-bold text-sm">{stint.ppg.toFixed(1)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase">RPG/APG</div>
                    <div className="font-bold text-sm">{stint.rpg.toFixed(1)}/{stint.apg.toFixed(1)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase">OVR</div>
                    <div className="font-bold text-sm text-orange-400">{stint.ovr}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm italic mb-10">{legacyLine(state.peakOvr)}</p>

        <div className="flex items-center justify-center gap-4 mb-14">
          <button
            type="button"
            onClick={onRestart}
            className="bg-accent hover:bg-orange-600 transition-colors text-white font-bold px-8 py-4 rounded-full text-lg"
          >
            Jugar de nuevo
          </button>
          <button
            type="button"
            onClick={scrollToTimeline}
            className="border border-gray-700 hover:border-gray-500 transition-colors text-white font-bold px-8 py-4 rounded-full text-lg"
          >
            Ver timeline completo
          </button>
        </div>

        {/* ---------- Full timeline ---------- */}
        <div ref={timelineRef} className="bg-bgcard border border-gray-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-800 text-xs uppercase tracking-wide text-gray-500">
            Timeline completo
          </div>
          <div className="overflow-x-auto">
            <Timeline careerHistory={state.careerHistory} nextAge={null} />
          </div>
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
