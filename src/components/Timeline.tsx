import type { CareerPeriod } from '../types'
import TeamLogo from './TeamLogo'
import { TROPHY_ICONS } from '../data/trophies'

interface TimelineProps {
  careerHistory: CareerPeriod[]
  nextAge: number | null
}

function rowTint(period: CareerPeriod): string {
  if (period.team.conf === 'East') return 'bg-[#0d1117]'
  if (period.team.conf === 'West') return 'bg-[#110d0d]'
  return 'bg-[#0f0f0f]'
}

export default function Timeline({ careerHistory, nextAge }: TimelineProps) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="min-w-[720px]">
        <div className="grid grid-cols-[70px_1fr_70px_60px_60px_60px_60px_110px] gap-2 px-4 py-2 text-[11px] uppercase tracking-wide text-gray-500 border-b border-gray-800 sticky top-0 bg-bgprimary z-10">
          <div>Edad</div>
          <div>Club</div>
          <div className="text-center">OVR</div>
          <div className="text-center">PJ</div>
          <div className="text-center">PPG</div>
          <div className="text-center">RPG</div>
          <div className="text-center">APG</div>
          <div>Trofeos</div>
        </div>

        {careerHistory.map((period, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-[70px_1fr_70px_60px_60px_60px_60px_110px] gap-2 px-4 py-3 items-center border-b border-gray-900 animate-in ${rowTint(
              period
            )}`}
          >
            <div className="text-gray-300 font-semibold">{period.age}</div>
            <div className="flex items-center gap-2 min-w-0">
              <TeamLogo team={period.team} size={28} />
              <span className="truncate text-white text-sm">{period.team.name}</span>
            </div>
            <div className="text-center text-orange-400 font-bold">{period.ovr}</div>
            <div className="text-center text-gray-300">{period.gp}</div>
            <div className="text-center text-gray-300">{period.ppg.toFixed(1)}</div>
            <div className="text-center text-gray-300">{period.rpg.toFixed(1)}</div>
            <div className="text-center text-gray-300">{period.apg.toFixed(1)}</div>
            <div className="text-sm">
              {period.trophies.length > 0
                ? period.trophies.map((t, i) => (
                    <span key={i} title={t} className="mr-0.5">
                      {TROPHY_ICONS[t]}
                    </span>
                  ))
                : <span className="text-gray-700">—</span>}
            </div>
          </div>
        ))}

        {nextAge !== null && (
          <div className="grid grid-cols-[70px_1fr_70px_60px_60px_60px_60px_110px] gap-2 px-4 py-3 items-center border-l-2 border-accent bg-orange-950/30">
            <div className="text-gray-400 font-semibold">{nextAge}</div>
            <div className="text-gray-500 italic text-sm">Eligiendo equipo...</div>
            <div className="text-center text-gray-700">--</div>
            <div className="text-center text-gray-700">--</div>
            <div className="text-center text-gray-700">--</div>
            <div className="text-center text-gray-700">--</div>
            <div className="text-center text-gray-700">--</div>
            <div />
          </div>
        )}
      </div>
    </div>
  )
}
