import type { Position } from '../types'
import { POSITION_COLORS } from '../data/positions'

interface JerseyPreviewProps {
  lastName: string
  number: number | string
  position: Position
}

export default function JerseyPreview({ lastName, number, position }: JerseyPreviewProps) {
  const colors = POSITION_COLORS[position]
  const displayName = lastName.toUpperCase() || 'TU NOMBRE'
  const displayNumber = number === '' || number == null ? '00' : number
  const nameSize = displayName.length > 8 ? '14' : '18'

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 200 240" width="220" height="264" className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-colors duration-300">
        <path
          d="M60 30 L20 70 L50 85 L50 220 L150 220 L150 85 L180 70 L140 30 Q120 20 100 22 Q80 20 60 30Z"
          fill={colors.primary}
          stroke={colors.secondary}
          strokeWidth="3"
          className="transition-all duration-300"
        />
        <path d="M80 30 Q100 45 120 30" fill="none" stroke={colors.secondary} strokeWidth="3" />
        <path d="M20 70 L50 85 L60 65 L60 30" fill={colors.secondary} opacity="0.3" />
        <path d="M180 70 L150 85 L140 65 L140 30" fill={colors.secondary} opacity="0.3" />
        <text
          x="100"
          y="120"
          textAnchor="middle"
          fontFamily="Arial Black, Arial, sans-serif"
          fontWeight="900"
          fontSize={nameSize}
          fill={colors.secondary}
          letterSpacing="2"
        >
          {displayName.substring(0, 10)}
        </text>
        <text
          x="100"
          y="185"
          textAnchor="middle"
          fontFamily="Arial Black, Arial, sans-serif"
          fontWeight="900"
          fontSize="72"
          fill={colors.secondary}
          opacity="0.95"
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
