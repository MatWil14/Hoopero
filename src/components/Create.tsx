import { useState } from 'react'
import type { Hand, Mode, Player, Position } from '../types'
import { POSITIONS } from '../data/positions'
import { NATIONALITIES, type Nationality } from '../data/nationalities'
import JerseyPreview from './JerseyPreview'
import NationalitySelector from './NationalitySelector'
import PositionCourt from './PositionCourt'

interface CreateProps {
  onSubmit: (player: Player) => void
  initialPlayer?: Player | null
}

const MODES: { id: Mode; label: string; description: string; icon: string }[] = [
  { id: 'expres', label: 'Exprés', description: 'Decisiones cada 3 años · 7 tramos', icon: '⚡' },
  { id: 'normal', label: 'Normal', description: 'Decisiones cada 2 años · 10 tramos', icon: '🏀' },
  { id: 'intenso', label: 'Intenso', description: 'Decisiones cada 1 año · 19 tramos', icon: '🔥' },
]

export default function Create({ onSubmit, initialPlayer }: CreateProps) {
  const [lastName, setLastName] = useState(initialPlayer?.lastName ?? '')
  const [numberInput, setNumberInput] = useState(String(initialPlayer?.number ?? 23))
  const [position, setPosition] = useState<Position>(initialPlayer?.position ?? 'SG')
  const [nationality, setNationality] = useState<Nationality>(
    (initialPlayer && NATIONALITIES.find((n) => n.code === initialPlayer.code)) ?? NATIONALITIES[0]
  )
  const [hoverNationality, setHoverNationality] = useState<Nationality | null>(null)
  const [hand, setHand] = useState<Hand>(initialPlayer?.hand ?? 'diestro')
  const [mode, setMode] = useState<Mode>(initialPlayer?.mode ?? 'normal')

  const selectedPosition = POSITIONS.find((p) => p.id === position)!

  const numberValue = Number(numberInput)
  const numberIsEmpty = numberInput.trim() === ''
  const numberInRange = !numberIsEmpty && Number.isInteger(numberValue) && numberValue >= 0 && numberValue <= 99
  const numberError = !numberIsEmpty && !numberInRange ? 'Número inválido (0-99)' : null

  const canSubmit = lastName.trim().length > 0 && numberInRange

  function handleSubmit() {
    if (!canSubmit) return
    onSubmit({
      lastName: lastName.trim(),
      number: numberValue,
      position,
      nationality: nationality.name,
      flag: nationality.flag,
      code: nationality.code,
      hand,
      mode,
    })
  }

  return (
    <div className="min-h-screen bg-bgprimary text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-black mb-8">
          Creá tu jugador <span className="text-accent">.</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Panel izquierdo — preview */}
          <div className="bg-bgcard border border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center h-full">
            <div className="text-xs uppercase tracking-wide text-gray-500 mb-4 self-start">Preview</div>
            <JerseyPreview
              lastName={lastName}
              number={numberIsEmpty ? 0 : numberValue}
              position={position}
              colors={(hoverNationality ?? nationality).colors}
            />
          </div>

          {/* Panel central — identidad */}
          <div className="bg-bgcard border border-gray-800 rounded-2xl p-6">
            <div className="text-xs uppercase tracking-wide text-gray-500 mb-4">Identidad</div>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Apellido</label>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value.slice(0, 16))}
                  placeholder="Ej: James"
                  className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-3 py-2 outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Dorsal</label>
                <input
                  type="number"
                  min={0}
                  max={99}
                  value={numberInput}
                  onChange={(e) => setNumberInput(e.target.value.replace(/[^0-9]/g, ''))}
                  className={`w-full bg-[#0a0a0a] border rounded-lg px-3 py-2 outline-none focus:border-accent ${
                    numberError ? 'border-red-500' : 'border-gray-800'
                  }`}
                />
                {numberError && <p className="text-red-500 text-xs mt-1">{numberError}</p>}
              </div>
              <NationalitySelector value={nationality} onChange={setNationality} onHoverChange={setHoverNationality} />
              <div>
                <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Mano hábil</label>
                <div className="flex gap-2">
                  {(['diestro', 'zurdo'] as Hand[]).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHand(h)}
                      className={`flex-1 rounded-lg px-3 py-2 border capitalize transition-colors ${
                        hand === h ? 'border-accent bg-orange-950/30 text-accent' : 'border-gray-800 bg-[#0a0a0a] text-gray-300'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Panel derecho — posición */}
          <div className="bg-bgcard border border-gray-800 rounded-2xl p-6">
            <div className="text-xs uppercase tracking-wide text-gray-500 mb-4">Posición</div>
            <PositionCourt value={position} onChange={setPosition} />
            <div className="mt-4">
              <div className="text-accent font-bold text-lg">
                {selectedPosition.name} <span className="text-gray-500 text-sm font-normal">({selectedPosition.fullName})</span>
              </div>
              <p className="text-gray-400 text-sm mt-1">{selectedPosition.description}</p>
              <p className="text-gray-600 text-xs mt-1">{selectedPosition.stats}</p>
            </div>
          </div>
        </div>

        {/* Modo de carrera */}
        <div className="mb-8">
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-3">Modo de carrera</label>
          <div className="grid sm:grid-cols-3 gap-3">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`text-left rounded-xl border p-4 transition-colors ${
                  mode === m.id ? 'border-accent bg-orange-950/30' : 'border-gray-800 bg-bgcard'
                }`}
              >
                <div className={`font-bold flex items-center gap-2 ${mode === m.id ? 'text-accent' : 'text-white'}`}>
                  <span>{m.icon}</span>
                  {m.label}
                </div>
                <div className="text-xs text-gray-500 mt-1">{m.description}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!canSubmit}
          onClick={handleSubmit}
          className="bg-accent hover:bg-orange-600 disabled:opacity-40 disabled:pointer-events-none transition-colors text-white font-bold px-8 py-4 rounded-full text-lg"
        >
          Empezar carrera
        </button>
      </div>
    </div>
  )
}
