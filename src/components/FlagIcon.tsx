interface FlagIconProps {
  code: string
  name: string
  className?: string
}

export default function FlagIcon({ code, name, className = '' }: FlagIconProps) {
  const cc = code.toLowerCase()
  return (
    <img
      src={`https://flagcdn.com/24x18/${cc}.png`}
      srcSet={`https://flagcdn.com/48x36/${cc}.png 2x`}
      width="24"
      height="18"
      alt={name}
      className={`rounded-sm object-cover shrink-0 ${className}`}
    />
  )
}
