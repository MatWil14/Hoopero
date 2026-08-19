import type { GameEvent, EventOption } from '../types'

interface EventScreenProps {
  event: GameEvent
  onChoose: (option: EventOption) => void
}

const toneClasses: Record<EventOption['consequenceTone'], string> = {
  positive: 'text-positive',
  negative: 'text-negative',
  neutral: 'text-zinc-400',
}

export default function EventScreen({ event, onChoose }: EventScreenProps) {
  return (
    <div className="animate-in flex-1 min-h-0 flex flex-col justify-between">
      <div className="shrink-0">
        <h3 className="text-white text-sm font-bold mb-1">{event.title}</h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-2">{event.description}</p>
        <h2 className="text-accent text-xs font-bold tracking-widest uppercase">EVENTO</h2>
      </div>

      <div className="min-h-0 overflow-y-auto flex flex-col gap-2">
        {event.options.map((option, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onChoose(option)}
            className="w-full text-left bg-[#111111] border border-gray-800 rounded-lg py-2 px-3 shrink-0 transition-colors hover:border-accent hover:bg-[#1a1a1a]"
          >
            <div className="text-white text-sm font-semibold">{option.label}</div>
            <div className={`text-xs mt-0.5 ${toneClasses[option.consequenceTone]}`}>{option.consequenceText}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
