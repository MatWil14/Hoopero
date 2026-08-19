import { useId } from 'react'

export function DpoyTrophy({ size = 56 }: { size?: number }) {
  const gradId = useId()
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width={size} height={size}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path d="M40 10 L65 22 L65 45 Q65 65 40 74 Q15 65 15 45 L15 22 Z" fill={`url(#${gradId})`} />
      <path
        d="M40 17 L59 27 L59 45 Q59 61 40 69 Q21 61 21 45 L21 27 Z"
        fill="none"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="2"
      />
      <rect x="32" y="43" width="16" height="11" rx="3" fill="white" opacity="0.9" />
      <rect x="32" y="33" width="3.5" height="13" rx="2" fill="white" opacity="0.9" />
      <rect x="37" y="31" width="3.5" height="14" rx="2" fill="white" opacity="0.9" />
      <rect x="42" y="32" width="3.5" height="13" rx="2" fill="white" opacity="0.9" />
      <rect x="47" y="34" width="3" height="11" rx="2" fill="white" opacity="0.9" />
      <rect x="27" y="39" width="7" height="4" rx="2" fill="white" opacity="0.9" />
    </svg>
  )
}
