import HeroIntro from './HeroIntro'

interface HomeProps {
  onStart: () => void
}

const TICKER_ITEMS = ['SIN CUENTA', 'SIN DESCARGA', 'TU CARRERA, TUS DECISIONES', '30 EQUIPOS NBA', 'DEL DRAFT AL RETIRO']

export default function Home({ onStart }: HomeProps) {
  return (
    <div className="h-screen flex flex-col bg-bgprimary parquet-bg overflow-hidden">
      <HeroIntro onStart={onStart} />

      <div className="border-t border-gray-900 py-3 overflow-hidden shrink-0">
        <div data-ticker className="flex whitespace-nowrap animate-[ticker_18s_linear_infinite]" style={{ animation: 'ticker 18s linear infinite' }}>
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
