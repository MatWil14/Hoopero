import { useId } from 'react'

export function MvpTrophy({ size = 56 }: { size?: number }) {
  const gradId = useId()
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width={size} height={size}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      <path d="M22 14 L22 46 Q22 58 40 60 Q58 58 58 46 L58 14 Z" fill={`url(#${gradId})`} />
      <path d="M22 22 Q10 22 10 36 Q10 50 22 50" fill="none" stroke="#FFD700" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 22 Q70 22 70 36 Q70 50 58 50" fill="none" stroke="#FFD700" strokeWidth="4" strokeLinecap="round" />
      <rect x="36" y="60" width="8" height="7" fill="#B8860B" />
      <rect x="26" y="67" width="28" height="7" rx="2" fill="#B8860B" />
      <polygon
        points="40,22 42.5,30 51,30 44.5,35 47,43 40,38 33,43 35.5,35 29,30 37.5,30"
        fill="white"
        opacity="0.92"
      />
    </svg>
  )
}
