import type { TeamOption } from '../types'
import TeamLogo from './TeamLogo'

interface TeamOptionCardProps {
  option: TeamOption
  onClick: () => void
  disabled?: boolean
}

export default function TeamOptionCard({ option, onClick, disabled }: TeamOptionCardProps) {
  const { team, contractType, contractValue, isStay, isSuperteamForced } = option
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group w-full text-left bg-[#111111] border border-gray-800 rounded-xl p-4 transition-colors hover:border-accent hover:bg-[#1a1a1a] disabled:opacity-50 disabled:pointer-events-none"
    >
      <div className="flex items-center gap-3">
        <TeamLogo team={team} size={44} />
        <div className="min-w-0">
          <div className="text-white font-bold truncate">{team.name}</div>
          <div className="text-xs text-gray-500 truncate">
            {team.conf ? `${team.conf} · ${team.div}` : team.type === 'gleague' ? 'G League' : 'Liga Europea'}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-gray-400">{contractType}</span>
        <span className="text-accent font-bold">${contractValue}M</span>
      </div>
      {isStay && (
        <div className="mt-2 text-[11px] uppercase tracking-wide text-gray-500">Quedarte en el club</div>
      )}
      {isSuperteamForced && (
        <div className="mt-2 text-[11px] uppercase tracking-wide text-accent">Superequipo</div>
      )}
    </button>
  )
}
