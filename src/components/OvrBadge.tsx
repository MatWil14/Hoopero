interface OvrBadgeProps {
  ovr: number
  size?: number
}

function ovrColors(ovr: number): { border: string; text: string } {
  if (ovr <= 70) return { border: 'border-gray-600', text: 'text-gray-400' }
  if (ovr <= 80) return { border: 'border-orange-600', text: 'text-orange-500' }
  if (ovr <= 90) return { border: 'border-orange-400', text: 'text-orange-400' }
  return { border: 'border-yellow-400', text: 'text-yellow-300' }
}

export default function OvrBadge({ ovr, size = 80 }: OvrBadgeProps) {
  const { border, text } = ovrColors(ovr)
  return (
    <div
      className={`flex items-center justify-center rounded-full border-[3px] ${border} ${text} font-black shrink-0`}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {Number.isFinite(ovr) ? ovr : '--'}
    </div>
  )
}

export { ovrColors }
