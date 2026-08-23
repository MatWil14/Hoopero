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
  const allOptions = stayOption ? [...otherOptions, stayOption] : otherOptions

  return (
    <div className="animate-in flex flex-col gap-3">
      <div>
        {narrative && <p className="text-gray-400 text-sm line-clamp-2 mb-2">{narrative}</p>}
        <h2 className="text-accent text-xs font-bold tracking-widest uppercase">{decision.title}</h2>
        <p className="text-gray-500 text-xs mt-1">{decision.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {allOptions.map((option, idx) => {
          const isLastOdd = allOptions.length % 2 === 1 && idx === allOptions.length - 1
          const spanClass = isLastOdd ? (allOptions.length === 1 ? 'col-span-2' : 'col-span-2 mx-auto w-1/2') : ''
          return (
            <div key={idx} className={spanClass}>
              <TeamOptionCard option={option} onClick={() => onChoose(option)} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
