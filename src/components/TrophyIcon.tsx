import { useState, type FC } from 'react'
import type { TrophyName } from '../types'
import { TROPHY_ICONS, TROPHY_IMAGES } from '../data/trophies'
import { MvpTrophy } from './trophies/MvpTrophy'
import { AllStarTrophy } from './trophies/AllStarTrophy'
import { AllNbaTrophy } from './trophies/AllNbaTrophy'
import { RoyTrophy } from './trophies/RoyTrophy'
import { DpoyTrophy } from './trophies/DpoyTrophy'

interface TrophyIconProps {
  trophy: TrophyName
  size?: number
  className?: string
}

const SVG_TROPHIES: Partial<Record<TrophyName, FC<{ size?: number }>>> = {
  MVP: MvpTrophy,
  'All-Star': AllStarTrophy,
  'All-NBA Team': AllNbaTrophy,
  ROY: RoyTrophy,
  DPOY: DpoyTrophy,
}

export default function TrophyIcon({ trophy, size = 18, className = '' }: TrophyIconProps) {
  const [failed, setFailed] = useState(false)

  const SvgTrophy = SVG_TROPHIES[trophy]
  if (SvgTrophy) {
    return (
      <span title={trophy} className={`inline-block align-middle ${className}`}>
        <SvgTrophy size={size} />
      </span>
    )
  }

  const imageUrl = TROPHY_IMAGES[trophy]
  if (!imageUrl || failed) {
    return (
      <span title={trophy} className={className} style={{ fontSize: size }}>
        {TROPHY_ICONS[trophy]}
      </span>
    )
  }

  return (
    <img
      src={imageUrl}
      alt={trophy}
      title={trophy}
      className={`inline-block object-contain align-middle ${className}`}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  )
}
