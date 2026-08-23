import { useEffect, useRef, useState } from 'react'

interface OvrBadgeProps {
  ovr: number
  size?: number
  square?: boolean
}

function ovrColors(ovr: number): { border: string; text: string } {
  if (ovr <= 70) return { border: 'border-gray-600', text: 'text-gray-400' }
  if (ovr <= 80) return { border: 'border-orange-600', text: 'text-orange-500' }
  if (ovr <= 90) return { border: 'border-orange-400', text: 'text-orange-400' }
  return { border: 'border-yellow-400', text: 'text-yellow-300' }
}

const COUNT_DURATION_MS = 1200
const POP_DURATION_MS = 200
const FLOAT_DURATION_MS = 900

export default function OvrBadge({ ovr, size = 80, square = false }: OvrBadgeProps) {
  const [displayOvr, setDisplayOvr] = useState(ovr)
  const [direction, setDirection] = useState<'up' | 'down' | null>(null)
  const [popping, setPopping] = useState(false)
  const [floatDelta, setFloatDelta] = useState<{ value: number; key: number } | null>(null)
  const prevOvrRef = useRef(ovr)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const prev = prevOvrRef.current
    prevOvrRef.current = ovr

    if (!Number.isFinite(ovr) || ovr === prev) {
      setDisplayOvr(ovr)
      return
    }

    const delta = ovr - prev
    setDirection(delta > 0 ? 'up' : 'down')
    if (delta >= 5) {
      setFloatDelta({ value: delta, key: Date.now() })
    } else if (delta < 0) {
      setFloatDelta({ value: delta, key: Date.now() })
    }

    const start = performance.now()
    let raf = 0

    function tick(now: number) {
      const t = Math.min(1, (now - start) / COUNT_DURATION_MS)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayOvr(Math.round(prev + (ovr - prev) * eased))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
        rafRef.current = raf
      } else {
        setDisplayOvr(ovr)
        setDirection(null)
        setPopping(true)
        window.setTimeout(() => setPopping(false), POP_DURATION_MS)
      }
    }
    raf = requestAnimationFrame(tick)
    rafRef.current = raf

    const floatTimeout = window.setTimeout(() => setFloatDelta(null), FLOAT_DURATION_MS)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.clearTimeout(floatTimeout)
    }
  }, [ovr])

  const { border, text } = ovrColors(displayOvr)
  const glowClass = direction === 'up' ? 'ovr-glow-up' : direction === 'down' ? 'ovr-glow-down' : ''

  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <div
        className={`flex items-center justify-center ${square ? 'rounded-xl' : 'rounded-full'} border-[3px] ${border} ${text} font-black shrink-0 ${glowClass} ${
          popping ? 'ovr-pop' : ''
        }`}
        style={{ width: size, height: size, fontSize: size * 0.34 }}
      >
        {Number.isFinite(displayOvr) ? displayOvr : '--'}
      </div>
      {floatDelta !== null && (
        <span key={floatDelta.key} className={`ovr-float-delta ${floatDelta.value > 0 ? 'up' : 'down'}`}>
          {floatDelta.value > 0 ? `+${floatDelta.value}` : floatDelta.value}
        </span>
      )}
    </div>
  )
}

export { ovrColors }
