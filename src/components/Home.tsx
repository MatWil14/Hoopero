interface HomeProps {
  onStart: () => void
}

const TICKER_ITEMS = ['SIN CUENTA', 'SIN DESCARGA', 'TU CARRERA, TUS DECISIONES', '30 EQUIPOS NBA', 'DEL DRAFT AL RETIRO']

export default function Home({ onStart }: HomeProps) {
  return (
    <div className="h-screen flex flex-col bg-bgprimary parquet-bg overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-gray-500 text-xs sm:text-sm font-bold tracking-[0.3em] uppercase mb-4">
          Simulador de carrera NBA
        </p>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-white mb-6">
          HOOPERO<span className="text-accent">.</span>
        </h1>
        <p className="max-w-md text-gray-400 mb-10">
          Creá tu jugador y viví su carrera completa en una sola vista: decisiones, fichajes y trofeos, desde el
          draft hasta el retiro.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="bg-accent hover:bg-orange-600 transition-colors text-white font-bold px-8 py-4 rounded-full text-lg"
        >
          Crear jugador
        </button>
      </div>

      <div className="border-t border-gray-900 py-3 overflow-hidden shrink-0">
        <div className="flex whitespace-nowrap animate-[ticker_18s_linear_infinite]" style={{ animation: 'ticker 18s linear infinite' }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="mx-6 text-gray-600 text-xs font-bold tracking-widest">
              {item} ·
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  )
}
