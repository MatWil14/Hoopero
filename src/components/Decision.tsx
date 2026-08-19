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
    <div className="animate-in">
      {narrative && <p className="text-gray-400 text-xs italic mb-4">{narrative}</p>}
      <h2 className="text-accent text-sm font-bold tracking-[0.15em] uppercase mb-2">{decision.title}</h2>
      <p className="text-gray-400 text-sm mb-5">{decision.subtitle}</p>

      <div className="flex flex-col gap-3">
        {otherOptions.map((option, idx) => (
          <TeamOptionCard key={idx} option={option} onClick={() => onChoose(option)} />
        ))}
        {stayOption && <TeamOptionCard option={stayOption} onClick={() => onChoose(stayOption)} />}
      </div>
    </div>
  )
}
