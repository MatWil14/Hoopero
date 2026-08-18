import type { GameEvent, EventOption } from '../types'

interface EventScreenProps {
  event: GameEvent
  onChoose: (option: EventOption) => void
}

const toneClasses: Record<EventOption['consequenceTone'], string> = {
  positive: 'text-positive',
  negative: 'text-negative',
  neutral: 'text-gray-400',
}

export default function EventScreen({ event, onChoose }: EventScreenProps) {
  return (
    <div className="animate-in">
      <h2 className="text-white text-xl font-black mb-2">{event.title}</h2>
      <p className="text-gray-400 text-sm mb-5">{event.description}</p>

      <div className="flex flex-col gap-3">
        {event.options.map((option, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onChoose(option)}
            className="w-full text-left bg-bgcard border border-gray-800 rounded-xl p-4 transition-colors hover:border-accent hover:bg-bgcardhover"
          >
            <div className="text-white font-bold">{option.label}</div>
            <div className={`mt-1 text-xs ${toneClasses[option.consequenceTone]}`}>{option.consequenceText}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
