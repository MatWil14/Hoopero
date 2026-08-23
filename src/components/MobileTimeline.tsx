import { useEffect, useRef } from 'react'
import type { CareerPeriod } from '../types'

interface MobileTimelineProps {
  careerHistory: CareerPeriod[]
}

// Chips scroll horizontally instead of showing the full desktop table —
// mobile has no room for the right-hand Timeline panel.
export default function MobileTimeline({ careerHistory }: MobileTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [careerHistory.length])

  if (careerHistory.length === 0) return null

  return (
    <div ref={scrollRef} className="flex gap-2 overflow-x-auto pb-1 no-scrollbar shrink-0">
      {careerHistory.map((period, idx) => (
        <span
          key={idx}
          className="flex-shrink-0 px-2 py-1 rounded bg-white/10 text-xs text-gray-300 whitespace-nowrap"
        >
          {period.age} años · <span className="text-orange-400 font-bold">{period.ovr}</span>
        </span>
      ))}
    </div>
  )
}
