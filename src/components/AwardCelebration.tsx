import { useEffect, useState } from 'react'
import type { PendingCelebration } from '../types'
import { CELEBRATION_CONFIG } from '../data/trophies'
import TrophyIcon from './TrophyIcon'

interface AwardCelebrationProps {
  celebrations: PendingCelebration[]
  onDismiss: () => void
}

const DISPLAY_MS = 2200
const FADE_OUT_MS = 400

export default function AwardCelebration({ celebrations, onDismiss }: AwardCelebrationProps) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const leaveTimeout = window.setTimeout(() => setLeaving(true), DISPLAY_MS)
    const dismissTimeout = window.setTimeout(onDismiss, DISPLAY_MS + FADE_OUT_MS)
    return () => {
      window.clearTimeout(leaveTimeout)
      window.clearTimeout(dismissTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [celebrations])

  const entries = celebrations.map((c) => ({ ...c, config: CELEBRATION_CONFIG[c.trophy] })).filter((c) => c.config)
  if (entries.length === 0) return null

  const isMultiple = entries.length > 1

  const popClass = leaving ? 'award-celebration-pop-out' : 'award-celebration-pop'

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4 ${
        leaving ? 'award-backdrop-out' : 'award-backdrop-in'
      }`}
    >
      {isMultiple ? (
        <div className={`flex flex-col items-center text-center gap-5 max-w-sm ${popClass}`}>
          <div className="text-white text-lg font-black tracking-tight uppercase">¡Temporada de premios!</div>
          <div className="flex flex-col gap-4 w-full">
            {entries.map(({ trophy, isFirstTime, config }) => (
              <div key={trophy} className="flex items-center gap-3 text-left">
                <TrophyIcon trophy={trophy} size={40} className="shrink-0" />
                <div className="min-w-0">
                  <div className="text-white text-base font-black tracking-tight">{config!.title}</div>
                  <div className="text-gray-300 text-xs">{isFirstTime ? config!.firstPhrase : config!.repeatPhrase}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={`flex flex-col items-center text-center gap-4 max-w-sm ${popClass}`}>
          <TrophyIcon trophy={entries[0].trophy} size={88} />
          <div className="text-white text-2xl font-black tracking-tight">{entries[0].config!.title}</div>
          <div className="text-gray-300 text-sm">
            {entries[0].isFirstTime ? entries[0].config!.firstPhrase : entries[0].config!.repeatPhrase}
          </div>
        </div>
      )}
    </div>
  )
}
