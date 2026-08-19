import type { Decision as DecisionType, TeamOption } from '../types'
import TeamOptionCard from './TeamOptionCard'

interface DecisionProps {
  decision: DecisionType
  onChoose: (option: TeamOption) => void
  narrative?: string
}

export default function Decision({ decision, onChoose, narrative }: DecisionProps) {
  const stayOption = decision.options.find((o) => o.isStay)
  const otherOptions = decision.options.filter((o) => !o.isStay)

  return (
    <div className="animate-in flex-1 min-h-0 flex flex-col justify-between">
      <div className="shrink-0">
        {narrative && <p className="text-gray-400 text-sm line-clamp-2 mb-2">{narrative}</p>}
        <h2 className="text-accent text-xs font-bold tracking-widest uppercase">{decision.title}</h2>
      </div>

      <div className="min-h-0 overflow-y-auto flex flex-col gap-2">
        {otherOptions.map((option, idx) => (
          <TeamOptionCard key={idx} option={option} onClick={() => onChoose(option)} />
        ))}
        {stayOption && <TeamOptionCard option={stayOption} onClick={() => onChoose(stayOption)} />}
      </div>
    </div>
  )
}
