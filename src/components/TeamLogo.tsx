import { useState } from 'react'
import type { Team } from '../types'

interface TeamLogoProps {
  team: Team
  size?: number
  className?: string
}

function isLightColor(hex: string): boolean {
  const c = hex.replace('#', '')
  if (c.length !== 6) return false
  const r = parseInt(c.slice(0, 2), 16)
  const g = parseInt(c.slice(2, 4), 16)
  const b = parseInt(c.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.6
}

export default function TeamLogo({ team, size = 40, className = '' }: TeamLogoProps) {
  const [failed, setFailed] = useState(false)

  if (!team.logoUrl || failed) {
    const textColor = isLightColor(team.color) ? '#111111' : '#ffffff'
    return (
      <div
        className={`flex items-center justify-center rounded-full font-black shrink-0 ring-1 ring-white/10 ${className}`}
        style={{
          width: size,
          height: size,
          backgroundColor: team.color,
          color: textColor,
          fontSize: size * 0.32,
        }}
      >
        {team.abbr}
      </div>
    )
  }

  return (
    <img
      src={team.logoUrl}
      alt={team.name}
      className={`object-contain shrink-0 ${className}`}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  )
}
