import { useId } from 'react'

export function AllStarTrophy({ size = 56 }: { size?: number }) {
  const gradId = useId()
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width={size} height={size}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="100%" stopColor="#F5A623" />
        </linearGradient>
      </defs>
      <polygon
        points="40,8 47,28 68,28 52,41 58,62 40,50 22,62 28,41 12,28 33,28"
        fill={`url(#${gradId})`}
        stroke="#E8971A"
        strokeWidth="1"
      />
      <polygon points="40,18 44,30 57,30 46,38 50,50 40,43 30,50 34,38 23,30 36,30" fill="white" opacity="0.18" />
    </svg>
  )
}
