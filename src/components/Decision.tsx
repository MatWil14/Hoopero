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
    <div className="animate-in flex-1 flex flex-col md:flex-none gap-3">
      <div className="shrink-0">
        {narrative && <p className="text-gray-400 text-sm line-clamp-2 mb-2">{narrative}</p>}
        <h2 className="text-accent text-xs font-bold tracking-widest uppercase">{decision.title}</h2>
        <p className="text-gray-500 text-xs mt-1">{decision.subtitle}</p>
      </div>

      {/* flex-1 + justify-center vertically centers the cards in the space
          left over below the title on mobile; md:contents makes this wrapper
          a no-op on desktop, leaving the grid as a direct flex child like before. */}
      <div className="flex-1 flex flex-col justify-center gap-3 md:contents">
        <div className="grid grid-cols-3 md:grid-cols-2 gap-2 md:gap-3">
          {allOptions.map((option, idx) => {
            const isLastOdd = allOptions.length % 2 === 1 && idx === allOptions.length - 1
            const spanClass = isLastOdd
              ? allOptions.length === 1
                ? 'col-span-3 md:col-span-2'
                : 'md:col-span-2 md:mx-auto md:w-1/2'
              : ''
            return (
              <div key={idx} className={spanClass}>
                <TeamOptionCard option={option} onClick={() => onChoose(option)} />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
