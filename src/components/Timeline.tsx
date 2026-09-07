import { useEffect, useRef, useState } from 'react'
import type { CareerPeriod } from '../types'
import TeamLogo from './TeamLogo'
import TrophyIcon from './TrophyIcon'

interface TimelineProps {
  careerHistory: CareerPeriod[]
  nextAge: number | null
}

function rowTint(period: CareerPeriod): string {
  if (period.team.conf === 'East') return 'bg-[#0d1117]'
  if (period.team.conf === 'West') return 'bg-[#110d0d]'
  return 'bg-[#0f0f0f]'
}

// Counts up from 0 to `target` over `duration` ms, starting after `delay` ms.
// Runs once per mount — used so a period's stats count up the moment its row
// first appears, without replaying on every re-render.
function useCountUp(target: number, duration = 800, delay = 0): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let raf = 0
    const timeout = window.setTimeout(() => {
      const start = performance.now()
      function tick(now: number) {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setValue(target * eased)
        if (t < 1) raf = requestAnimationFrame(tick)
        else setValue(target)
      }
      raf = requestAnimationFrame(tick)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      if (raf) cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return value
}

function TimelineRow({ period }: { period: CareerPeriod }) {
  const ppg = useCountUp(period.ppg, 800, 0)
  const rpg = useCountUp(period.rpg, 800, 150)
  const apg = useCountUp(period.apg, 800, 300)

  return (
    <div className={`border-b border-gray-900 animate-in ${rowTint(period)}`}>
      <div className="grid grid-cols-[70px_1fr_70px_60px_60px_60px_60px_110px] gap-2 px-4 py-3 items-center">
        <div className="text-gray-300 font-semibold">{period.age}</div>
        <div className="flex items-center gap-2 min-w-0">
          <TeamLogo team={period.team} size={28} />
          <span className="truncate text-white text-sm">{period.team.name}</span>
        </div>
        <div className="text-center text-orange-400 font-bold">{period.ovr}</div>
        <div className="text-center text-gray-300">{period.gp}</div>
        <div className="text-center text-gray-300">{ppg.toFixed(1)}</div>
        <div className="text-center text-gray-300">{rpg.toFixed(1)}</div>
        <div className="text-center text-gray-300">{apg.toFixed(1)}</div>
        <div className="text-sm">
          {period.trophies.length > 0
            ? period.trophies.map((t, i) => <TrophyIcon key={i} trophy={t} size={16} className="mr-0.5" />)
            : <span className="text-gray-700">—</span>}
        </div>
      </div>
      {period.eventFeedback && (
        <div className="px-4 pb-2 -mt-1.5 text-xs text-accent/80">{period.eventFeedback}</div>
      )}
    </div>
  )
}

export default function Timeline({ careerHistory, nextAge }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (nextAge === null) return
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [careerHistory.length, nextAge])

  return (
    <div ref={containerRef} className="h-full overflow-y-auto">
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
          <TimelineRow key={idx} period={period} />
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

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
