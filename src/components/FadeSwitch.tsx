import { useEffect, useRef, useState, type ReactNode } from 'react'

interface FadeSwitchProps {
  contentKey: string
  children: ReactNode
}

const FADE_OUT_MS = 200
const LOADING_MS = 600
const FADE_IN_MS = 300

type Phase = 'idle' | 'out' | 'loading' | 'entering' | 'entered'

// Crossfades between screens instead of swapping instantly: fades the old
// panel out, holds a short "advancing season" interstitial, then fades the
// new period in. Total transition stays under ~1.1s (200 + 600 + 300ms).
export default function FadeSwitch({ contentKey, children }: FadeSwitchProps) {
  const [renderedKey, setRenderedKey] = useState(contentKey)
  const [content, setContent] = useState(children)
  const [phase, setPhase] = useState<Phase>('idle')
  const timeoutsRef = useRef<number[]>([])
  const framesRef = useRef<number[]>([])

  useEffect(() => {
    if (contentKey === renderedKey) {
      setContent(children)
      return
    }

    setPhase('out')
    const outTimeout = window.setTimeout(() => {
      setPhase('loading')
      const loadingTimeout = window.setTimeout(() => {
        setContent(children)
        setRenderedKey(contentKey)
        setPhase('entering')
        // Double rAF so the browser paints the opacity-0 "entering" frame
        // before we flip to opacity-100 — otherwise the two state updates
        // can land in the same commit and the fade-in transition never runs.
        const frame1 = requestAnimationFrame(() => {
          const frame2 = requestAnimationFrame(() => {
            setPhase('entered')
            const inTimeout = window.setTimeout(() => setPhase('idle'), FADE_IN_MS)
            timeoutsRef.current.push(inTimeout)
          })
          framesRef.current.push(frame2)
        })
        framesRef.current.push(frame1)
      }, LOADING_MS)
      timeoutsRef.current.push(loadingTimeout)
    }, FADE_OUT_MS)
    timeoutsRef.current.push(outTimeout)

    return () => {
      timeoutsRef.current.forEach((t) => window.clearTimeout(t))
      framesRef.current.forEach((f) => cancelAnimationFrame(f))
      timeoutsRef.current = []
      framesRef.current = []
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentKey])

  const isTransitioning = phase !== 'idle'
  const isHidden = phase === 'out' || phase === 'entering'
  const durationMs = phase === 'out' ? FADE_OUT_MS : FADE_IN_MS

  return (
    <div
      className={`flex-1 min-h-0 flex flex-col transition-opacity ${isHidden ? 'opacity-0' : 'opacity-100'} ${
        isTransitioning ? 'pointer-events-none' : ''
      }`}
      style={{ transitionDuration: `${durationMs}ms` }}
    >
      {phase === 'loading' ? (
        <div className="flex-1 flex items-center justify-center">
          <span className="text-gray-500 text-sm">⏳ Avanzando temporada...</span>
        </div>
      ) : (
        content
      )}
    </div>
  )
}
