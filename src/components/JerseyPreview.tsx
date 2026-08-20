import type { Position } from '../types'
import { POSITION_COLORS } from '../data/positions'

interface JerseyPreviewProps {
  lastName: string
  number: number | string
  position: Position
}

function shadeColor(hex: string, percent: number) {
  const f = parseInt(hex.slice(1), 16)
  const t = percent < 0 ? 0 : 255
  const p = percent < 0 ? percent * -1 : percent
  const R = f >> 16
  const G = (f >> 8) & 0x00ff
  const B = f & 0x0000ff
  const newColor =
    (0x1000000 +
      (Math.round((t - R) * p) + R) * 0x10000 +
      (Math.round((t - G) * p) + G) * 0x100 +
      (Math.round((t - B) * p) + B))
      .toString(16)
      .slice(1)
  return `#${newColor}`
}

export default function JerseyPreview({ lastName, number, position }: JerseyPreviewProps) {
  const colors = POSITION_COLORS[position]
  const displayName = lastName.toUpperCase() || 'TU NOMBRE'
  const displayNumber = number === '' || number == null ? '00' : number
  const gradientId = `jerseyGrad-${position}`
  const shadowColor = shadeColor(colors.primary, -0.35)

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 200 240" width="220" height="264" className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-colors duration-300">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={shadowColor} />
            <stop offset="14%" stopColor={colors.primary} />
            <stop offset="50%" stopColor={colors.primary} />
            <stop offset="86%" stopColor={colors.primary} />
            <stop offset="100%" stopColor={shadowColor} />
          </linearGradient>
        </defs>
        {/* Sleeveless tank-top body: wide shoulders, curved armholes, V-neck, straight hem */}
        <path
          d="M82,24 Q60,19 38,30 Q25,56 52,96 L45,212 L155,212 L148,96 Q175,56 162,30 Q140,19 118,24 Q100,50 82,24 Z"
          fill={`url(#${gradientId})`}
          stroke={colors.secondary}
          strokeWidth="3"
          strokeLinejoin="round"
          className="transition-all duration-300"
        />
        {/* Collar trim */}
        <path
          d="M78,29 Q100,53 122,29"
          fill="none"
          stroke={colors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.85"
        />
        <text
          x="100"
          y="78"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fill={colors.secondary}
          className="text-xs font-bold tracking-widest"
        >
          {displayName.substring(0, 10)}
        </text>
        <text
          x="100"
          y="165"
          textAnchor="middle"
          fontFamily="Arial Black, Arial, sans-serif"
          fill={colors.secondary}
          className="text-5xl font-black"
        >
          {String(displayNumber).substring(0, 2)}
        </text>
      </svg>
      <div
        className="px-3 py-1 rounded-full text-sm font-bold transition-colors duration-300"
        style={{ backgroundColor: colors.primary, color: colors.secondary }}
      >
        {position}
      </div>
    </div>
  )
}
