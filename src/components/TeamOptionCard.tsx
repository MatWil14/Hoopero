import type { TeamOption } from '../types'
import TeamLogo from './TeamLogo'

interface TeamOptionCardProps {
  option: TeamOption
  onClick: () => void
  disabled?: boolean
}

export default function TeamOptionCard({ option, onClick, disabled }: TeamOptionCardProps) {
  const { team, contractValue, isStay } = option
  const subtitle = isStay
    ? 'Quedarte en el club'
    : team.conf
    ? `${team.conf} · ${team.div}`
    : team.type === 'gleague'
    ? 'G League'
    : 'Liga Europea'

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center gap-3 text-left bg-[#111111] border border-gray-800 rounded-lg py-2 px-3 shrink-0 transition-colors hover:border-accent hover:bg-[#1a1a1a] disabled:opacity-50 disabled:pointer-events-none"
    >
      <TeamLogo team={team} size={28} />
      <div className="min-w-0 flex-1">
        <div className="text-white text-sm font-semibold truncate">{team.name}</div>
        <div className="text-xs text-zinc-400 truncate">{subtitle}</div>
      </div>
      <span className="text-sm text-orange-400 font-bold shrink-0">${contractValue}M</span>
    </button>
  )
}
