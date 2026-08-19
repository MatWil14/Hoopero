import { useId } from 'react'

export function RoyTrophy({ size = 56 }: { size?: number }) {
  const gradId = useId()
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width={size} height={size}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
      </defs>
      <path d="M22 20 L22 50 Q22 60 40 62 Q58 60 58 50 L58 20 Z" fill={`url(#${gradId})`} />
      <path d="M22 28 Q12 28 12 40 Q12 52 22 52" fill="none" stroke="#4ADE80" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 28 Q68 28 68 40 Q68 52 58 52" fill="none" stroke="#4ADE80" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="36" y="62" width="8" height="6" fill="#16A34A" />
      <rect x="26" y="68" width="28" height="7" rx="2" fill="#16A34A" />
      <polygon points="44,24 36,38 42,38 36,54 48,36 42,36 48,24" fill="white" opacity="0.92" />
    </svg>
  )
}
