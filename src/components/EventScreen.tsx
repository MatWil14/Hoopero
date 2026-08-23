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
    <div className="animate-in flex-1 flex flex-col md:flex-none gap-3">
      <div className="shrink-0">
        <h2 className="text-accent text-xs font-bold tracking-widest uppercase">Evento</h2>
        <h3 className="text-white text-sm font-bold mt-1">{event.title}</h3>
        <p className="text-gray-500 text-xs mt-1 line-clamp-2">{event.description}</p>
      </div>

      {/* flex-1 + justify-center vertically centers the option cards in the
          space left over below the title on mobile; md:contents makes this
          wrapper a no-op on desktop, leaving the grid as a direct flex child. */}
      <div className="flex-1 flex flex-col justify-center gap-3 md:contents">
        <div className="grid grid-cols-2 gap-3">
          {event.options.map((option, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onChoose(option)}
              className="w-full h-full flex flex-col items-center justify-center text-center gap-1 bg-[#111111] border border-gray-800 rounded-lg py-3 px-2 transition-colors hover:border-accent hover:bg-[#1a1a1a]"
            >
              <div className="text-white text-sm font-semibold">{option.label}</div>
              <div className={`text-xs ${toneClasses[option.consequenceTone]}`}>{option.consequenceText}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
