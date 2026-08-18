import { useMemo, useState } from 'react'
import type { Hand, Mode, Player, Position } from '../types'
import { POSITIONS } from '../data/positions'
import { NATIONALITIES } from '../data/nationalities'

interface CreateProps {
  onSubmit: (player: Player) => void
}

const MODES: { id: Mode; label: string; description: string }[] = [
  { id: 'expres', label: 'Exprés', description: 'Decisiones cada 3 años · 7 tramos' },
  { id: 'normal', label: 'Normal', description: 'Decisiones cada 2 años · 10 tramos' },
  { id: 'intenso', label: 'Intenso', description: 'Decisiones cada 1 año · 19 tramos' },
]

export default function Create({ onSubmit }: CreateProps) {
  const [lastName, setLastName] = useState('')
  const [number, setNumber] = useState(23)
  const [position, setPosition] = useState<Position>('SG')
  const [nationalityQuery, setNationalityQuery] = useState('')
  const [nationalityOpen, setNationalityOpen] = useState(false)
  const [nationalityIdx, setNationalityIdx] = useState(0)
  const [hand, setHand] = useState<Hand>('diestro')
  const [mode, setMode] = useState<Mode>('normal')

  const selectedNationality = NATIONALITIES[nationalityIdx]
  const selectedPosition = POSITIONS.find((p) => p.id === position)!

  const filteredNationalities = useMemo(() => {
    const q = nationalityQuery.trim().toLowerCase()
    if (!q) return NATIONALITIES
    return NATIONALITIES.filter((n) => n.name.toLowerCase().includes(q))
  }, [nationalityQuery])

  const canSubmit = lastName.trim().length > 0 && number >= 1 && number <= 99

  function handleSubmit() {
    if (!canSubmit) return
    onSubmit({
      lastName: lastName.trim(),
      number,
      position,
      nationality: selectedNationality.name,
      flag: selectedNationality.flag,
      hand,
      mode,
    })
  }

  return (
    <div className="min-h-screen bg-bgprimary text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-black mb-8">
          Creá tu jugador <span className="text-accent">.</span>
        </h1>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Apellido</label>
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value.slice(0, 16))}
              placeholder="Ej: Wilde"
              className="w-full bg-bgcard border border-gray-800 rounded-lg px-3 py-2 outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Dorsal</label>
            <input
              type="number"
              min={1}
              max={99}
              value={number}
              onChange={(e) => setNumber(clampNumber(e.target.value))}
              className="w-full bg-bgcard border border-gray-800 rounded-lg px-3 py-2 outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Nacionalidad</label>
            <button
              type="button"
              onClick={() => setNationalityOpen((v) => !v)}
              className="w-full flex items-center justify-between bg-bgcard border border-gray-800 rounded-lg px-3 py-2 text-left"
            >
              <span>
                {selectedNationality.flag} {selectedNationality.name}
              </span>
              <span className="text-gray-500">▾</span>
            </button>
            {nationalityOpen && (
              <div className="absolute z-20 mt-1 w-full bg-[#161616] border border-gray-800 rounded-lg shadow-xl overflow-hidden">
                <input
                  autoFocus
                  value={nationalityQuery}
                  onChange={(e) => setNationalityQuery(e.target.value)}
                  placeholder="Buscar país..."
                  className="w-full bg-transparent border-b border-gray-800 px-3 py-2 outline-none text-sm"
                />
                <div className="max-h-56 overflow-y-auto">
                  {filteredNationalities.map((n) => {
                    const idx = NATIONALITIES.indexOf(n)
                    return (
                      <button
                        key={n.name}
                        type="button"
                        onClick={() => {
                          setNationalityIdx(idx)
                          setNationalityOpen(false)
                          setNationalityQuery('')
                        }}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-bgcardhover"
                      >
                        {n.flag} {n.name}
                      </button>
                    )
                  })}
                  {filteredNationalities.length === 0 && (
                    <div className="px-3 py-2 text-sm text-gray-500">Sin resultados</div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Mano hábil</label>
            <div className="flex gap-2">
              {(['diestro', 'zurdo'] as Hand[]).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHand(h)}
                  className={`flex-1 rounded-lg px-3 py-2 border capitalize ${
                    hand === h ? 'border-accent bg-orange-950/30 text-accent' : 'border-gray-800 bg-bgcard text-gray-300'
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-3">Posición</label>
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <svg viewBox="0 0 100 100" className="w-56 h-56 shrink-0">
              <rect x="2" y="2" width="96" height="96" rx="4" fill="#0d0d0d" stroke="#333" strokeWidth="1" />
              <circle cx="50" cy="82" r="14" fill="none" stroke="#333" strokeWidth="1" />
              <path d="M 20 100 A 30 30 0 0 1 80 100" fill="none" stroke="#333" strokeWidth="1" />
              <line x1="10" y1="2" x2="90" y2="2" stroke="#333" strokeWidth="1" />
              {POSITIONS.map((p) => (
                <g key={p.id} onClick={() => setPosition(p.id)} className="cursor-pointer">
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={position === p.id ? 8 : 6.5}
                    fill={position === p.id ? '#F97316' : '#1a1a1a'}
                    stroke={position === p.id ? '#F97316' : '#555'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={p.x}
                    y={p.y + 3}
                    textAnchor="middle"
                    fontSize="6"
                    fontWeight="bold"
                    fill={position === p.id ? '#0a0a0a' : '#ccc'}
                  >
                    {p.id}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex-1">
              <div className="text-accent font-bold text-lg">
                {selectedPosition.name} <span className="text-gray-500 text-sm font-normal">({selectedPosition.fullName})</span>
              </div>
              <p className="text-gray-400 text-sm mt-1">{selectedPosition.description}</p>
              <p className="text-gray-600 text-xs mt-1">{selectedPosition.stats}</p>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <label className="block text-xs uppercase tracking-wide text-gray-500 mb-3">Modo de carrera</label>
          <div className="grid sm:grid-cols-3 gap-3">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`text-left rounded-xl border p-4 ${
                  mode === m.id ? 'border-accent bg-orange-950/30' : 'border-gray-800 bg-bgcard'
                }`}
              >
                <div className={`font-bold ${mode === m.id ? 'text-accent' : 'text-white'}`}>{m.label}</div>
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

function clampNumber(raw: string): number {
  const n = parseInt(raw, 10)
  if (Number.isNaN(n)) return 1
  return Math.min(99, Math.max(1, n))
}
