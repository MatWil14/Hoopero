import type { Position } from '../types'
import { POSITIONS } from '../data/positions'

interface PositionCourtProps {
  value: Position
  onChange: (p: Position) => void
}

const LINE = 'rgba(255,255,255,0.5)'

export default function PositionCourt({ value, onChange }: PositionCourtProps) {
  return (
    <svg viewBox="0 0 300 320" className="w-full max-w-[280px] mx-auto" role="img" aria-label="Media cancha NBA">
      <rect x="0" y="0" width="300" height="320" rx="8" fill="#1a2e1a" />
      <rect x="10" y="10" width="280" height="300" fill="none" stroke={LINE} strokeWidth="2" />

      {/* Paint / key */}
      <rect x="110" y="10" width="80" height="100" fill="none" stroke={LINE} strokeWidth="2" />
      <circle cx="150" cy="110" r="40" fill="none" stroke={LINE} strokeWidth="2" />

      {/* Restricted area + backboard */}
      <rect x="120" y="8" width="60" height="4" fill={LINE} />
      <circle cx="150" cy="30" r="22" fill="none" stroke={LINE} strokeWidth="1.5" />

      {/* Three point line */}
      <path
        d="M 20 10 L 20 150 A 210 210 0 0 0 280 150 L 280 10"
        fill="none"
        stroke={LINE}
        strokeWidth="2"
      />

      {/* Half-court line + center circle */}
      <line x1="10" y1="310" x2="290" y2="310" stroke={LINE} strokeWidth="2" />
      <path d="M 120 310 A 30 30 0 0 1 180 310" fill="none" stroke={LINE} strokeWidth="2" />

      {POSITIONS.map((p) => {
        const selected = value === p.id
        return (
          <g
            key={p.id}
            onClick={() => onChange(p.id)}
            className="cursor-pointer"
          >
            {selected && (
              <circle cx={p.x} cy={p.y} r="8" fill="none" stroke="#F97316" strokeWidth="2" opacity="0.6" className="animate-ping" />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={selected ? 16 : 13}
              fill={selected ? '#F97316' : '#111111'}
              stroke={selected ? '#F97316' : '#555'}
              strokeWidth="2"
            />
            <text
              x={p.x}
              y={p.y + 5}
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill={selected ? '#0a0a0a' : '#ccc'}
            >
              {p.id}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
