import { useMemo, useRef, useState } from 'react'
import { NATIONALITIES, type Nationality } from '../data/nationalities'
import FlagIcon from './FlagIcon'

interface NationalitySelectorProps {
  value: Nationality
  onChange: (n: Nationality) => void
  onHoverChange?: (n: Nationality | null) => void
}

export default function NationalitySelector({ value, onChange, onHoverChange }: NationalitySelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return NATIONALITIES
    return NATIONALITIES.filter((n) => n.name.toLowerCase().includes(q))
  }, [query])

  function close() {
    setOpen(false)
    setQuery('')
    onHoverChange?.(null)
  }

  return (
    <div className="relative" ref={containerRef}>
      <label className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Nacionalidad</label>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between bg-bgcard border border-gray-800 rounded-lg px-3 py-2 text-left hover:border-gray-700 transition-colors"
      >
        <span className="flex items-center gap-2">
          <FlagIcon code={value.code} name={value.name} />
          <span>{value.name}</span>
        </span>
        <span className={`text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={close} />
          <div className="absolute z-20 mt-1 w-full bg-[#161616] border border-gray-800 rounded-lg shadow-xl overflow-hidden">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar país..."
              className="w-full bg-transparent border-b border-gray-800 px-3 py-2 outline-none text-sm"
            />
            <div className="max-h-56 overflow-y-auto" onMouseLeave={() => onHoverChange?.(null)}>
              {filtered.map((n) => (
                <button
                  key={n.name}
                  type="button"
                  onClick={() => {
                    onChange(n)
                    close()
                  }}
                  onMouseEnter={() => onHoverChange?.(n)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-bgcardhover flex items-center gap-2 ${
                    n.name === value.name ? 'text-accent' : ''
                  }`}
                >
                  <FlagIcon code={n.code} name={n.name} />
                  <span>{n.name}</span>
                </button>
              ))}
              {filtered.length === 0 && <div className="px-3 py-2 text-sm text-gray-500">Sin resultados</div>}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
