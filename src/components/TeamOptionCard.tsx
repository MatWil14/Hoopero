import type { Team, TeamOption, Tier } from '../types'
import TeamLogo from './TeamLogo'

interface TeamOptionCardProps {
  option: TeamOption
  onClick: () => void
  disabled?: boolean
}

const TIER_LABELS: Record<Tier, string> = {
  elite: 'Elite',
  mid: 'Competitivo',
  rebuild: 'Reconstrucción',
}

// NBA teams get a wins-based record line; G-League/European teams have no
// real win-loss record, so they fall back to their manual tier label.
function getTeamRecordDisplay(team: Team): { text: string; colorClass: string } {
  if (team.type !== 'nba') {
    return { text: TIER_LABELS[team.tier ?? 'mid'], colorClass: 'text-zinc-500' }
  }
  if (team.wins >= 50) return { text: `🏆 ${team.wins} wins · Contendiente`, colorClass: 'text-positive' }
  if (team.wins >= 35) return { text: `⚡ ${team.wins} wins · Competitivo`, colorClass: 'text-amber-400' }
  return { text: `🔨 ${team.wins} wins · Reconstrucción`, colorClass: 'text-zinc-500' }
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
  const record = getTeamRecordDisplay(team)

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full h-full flex flex-col items-center text-center gap-0.5 bg-[#111111] border border-gray-800 rounded-lg py-2 px-1 md:py-2.5 md:px-2 transition-colors hover:border-accent hover:bg-[#1a1a1a] disabled:opacity-50 disabled:pointer-events-none"
    >
      <span className="text-[8px] md:text-[9px] text-gray-500 uppercase tracking-wide font-bold">
        {isStay ? 'Quedarte' : 'Fichar por'}
      </span>
      <div className="text-white text-[11px] md:text-xs font-bold leading-tight truncate max-w-full">{team.name}</div>
      <TeamLogo team={team} size={40} className="my-1 md:hidden" />
      <TeamLogo team={team} size={48} className="my-1 hidden md:block" />
      <div className="text-[9px] md:text-[10px] text-zinc-500 truncate max-w-full">{subtitle}</div>
      <div className={`text-[8px] md:text-[9px] font-semibold truncate max-w-full ${record.colorClass}`}>{record.text}</div>
      <span className="hidden md:inline text-sm text-orange-400 font-bold">${contractValue}M</span>
    </button>
  )
}
