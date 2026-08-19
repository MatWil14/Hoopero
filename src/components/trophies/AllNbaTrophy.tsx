export function AllNbaTrophy({ size = 56 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width={size} height={size}>
      <path d="M20 36 L20 23 L32 33 L40 18 L48 33 L60 23 L60 36 Z" fill="#F97316" />
      <rect x="20" y="34" width="40" height="5" rx="1" fill="#EA6A0A" />
      <circle cx="40" cy="57" r="18" fill="#F97316" />
      <path d="M22 57 Q40 50 58 57" fill="none" stroke="#B8510A" strokeWidth="1.5" />
      <path d="M22 57 Q40 64 58 57" fill="none" stroke="#B8510A" strokeWidth="1.5" />
      <line x1="40" y1="39" x2="40" y2="75" stroke="#B8510A" strokeWidth="1.5" />
    </svg>
  )
}
