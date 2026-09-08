/**
 * HeroIntro — entrada del hero de HOOPERO, una vez por carga de página.
 * Solo CSS keyframes + SVG inline. Cero dependencias.
 *
 * Maquinaria portada del artboard de Design (measure() + keyframes ballX/ballY/
 * ballSquash + línea SVG con dash + nodos + swap del punto). El markup, la
 * tipografía, los colores y el copy son los de Home.tsx.
 *
 * TIMELINE (todo * --k; 1 = spec)
 *   0.30s  línea 1px: draw izq -> der (1480ms)
 *   0.50s  la pelota entra desde fuera del viewport (1400ms)
 *          picadas / nodos en 0.76 · 1.16 · 1.47 · 1.70 · 1.90s
 *   1.90s  swap: aparece el punto real del <h1> y hereda el squash; la pelota hace fade
 *   1.95s  la pelota se desmonta
 *   2.00s  línea + nodos + labels: fade (250ms) -> invisible 2.25s, desmonte 2.35s
 *   2.30s  subtítulo: translateY 8px + fade   (handoff: overlay ya invisible)
 *   2.50s  botón: scale .96 -> 1 + fade
 *   intro total ~2.85s
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import styles from './HeroIntro.module.css'

interface HeroIntroProps {
  onStart: () => void
}

const IMPACTS = [760, 1160, 1470, 1700, 1900] // ms — coinciden con los % de ballY
const FRACS = [0.1, 0.33, 0.56, 0.79, 1.0] //   posición de cada nodo sobre --span
const NAMES = ['Draft', 'Rookie', 'All-Star', 'Anillo', 'Retiro']
const K = 1 // velocidad global de la intro

export default function HeroIntro({ onStart }: HeroIntroProps) {
  const root = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)
  const [ballLive, setBallLive] = useState(true)
  const [overlayLive, setOverlayLive] = useState(true)

  // Mide el punto real del <h1> y publica las variables que consumen los keyframes.
  // Solo se LEEN posiciones: la animación es 100% transform/opacity.
  const measure = useCallback(() => {
    const el = root.current
    if (!el) return
    const word = el.querySelector<HTMLElement>('[data-wordmark]')
    const dot = el.querySelector<HTMLElement>('[data-dot]')
    if (!word || !dot) return
    const hr = el.getBoundingClientRect()
    const wr = word.getBoundingClientRect()
    const dr = dot.getBoundingClientRect()
    const x0 = wr.left - hr.left
    const dotX = dr.left - hr.left + dr.width / 2
    const baseline = dr.bottom - hr.top // el círculo inline-block apoya en la baseline
    el.style.setProperty('--lx0', `${x0}px`)
    el.style.setProperty('--span', `${Math.max(1, dotX - x0)}px`)
    el.style.setProperty('--dot-x', `${dotX}px`)
    el.style.setProperty('--line-y', `${baseline}px`)
    el.style.setProperty('--dot-d', `${dr.width}px`)
    el.style.setProperty('--h0', `${baseline + 140}px`) // entra desde fuera del viewport
    // La línea se dibuja 1:1 (sin escala de viewBox) para que el dash no se deforme
    const svg = el.querySelector<SVGSVGElement>('[data-line]')
    const w = Math.max(1, Math.round(dotX - x0))
    if (svg) {
      svg.setAttribute('viewBox', `0 0 ${w} 2`)
      svg.querySelector('path')?.setAttribute('d', `M0 1 H${w}`)
    }
  }, [])

  // Medición antes del primer paint: evita el flash de la pelota sin --h0 y no
  // introduce layout shift (measure() solo lee, nunca escribe geometría del flujo).
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true)
      return
    }
    measure()
  }, [measure])

  useEffect(() => {
    if (reduced) return

    // Re-medir cuando termina de cargar cualquier fuente (si el <h1> usara webfont).
    if (document.fonts?.ready) void document.fonts.ready.then(() => measure())

    // measure() hace 3 getBoundingClientRect; se agrupa por frame con rAF.
    let raf = 0
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => measure())
    }
    const ro = new ResizeObserver(schedule)
    if (root.current) ro.observe(root.current)
    window.addEventListener('resize', schedule)

    // Desmonte de lo transitorio: nada residual en el estado final.
    const t1 = window.setTimeout(() => setBallLive(false), 1950 * K)
    const t2 = window.setTimeout(() => setOverlayLive(false), 2350 * K)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', schedule)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [measure, reduced])

  const showLayers = !reduced

  return (
    <div
      ref={root}
      data-hero
      className="flex-1 flex flex-col items-center justify-center px-6 text-center relative overflow-hidden"
      style={{ '--k': K } as CSSProperties}
    >
      <p className="text-gray-500 text-xs sm:text-sm font-bold tracking-[0.3em] uppercase mb-4">
        Simulador de carrera NBA
      </p>

      {/* El <h1> lleva el texto completo desde el primer render (LCP + lectores de pantalla).
          El "." real va en un span sr-only; el círculo visible es decorativo. */}
      <h1 data-wordmark className="text-5xl sm:text-7xl font-black tracking-tight text-white mb-6">
        HOOPERO
        <span data-dot data-anim className={styles.dot}>
          <span className="sr-only">.</span>
        </span>
      </h1>

      <p data-anim className={`max-w-md text-gray-400 mb-10 ${styles.sub}`}>
        Creá tu jugador y viví su carrera completa en una sola vista: decisiones, fichajes y trofeos, desde el
        draft hasta el retiro.
      </p>

      {/* Montado y clickeable desde el frame 0; la animación nunca lo bloquea. */}
      <button
        type="button"
        onClick={onStart}
        data-anim
        className={`bg-accent hover:bg-orange-600 transition-colors text-white font-bold px-8 py-4 rounded-full text-lg ${styles.cta}`}
      >
        Crear jugador
      </button>

      {showLayers && overlayLive && (
        <div data-anim className={styles.overlay} aria-hidden="true">
          <svg data-line viewBox="0 0 720 2" preserveAspectRatio="none" aria-hidden="true" className={styles.line}>
            <path
              d="M0 1 H720"
              pathLength="100"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity=".35"
              strokeWidth="1"
            />
          </svg>
          {FRACS.map((f, i) => (
            <div
              key={NAMES[i]}
              data-node={i + 1}
              className={styles.node}
              style={{ left: `calc(var(--lx0, 0px) + var(--span, 720px) * ${f})` }}
            >
              <div className={styles.tick} style={{ animationDelay: `calc(${IMPACTS[i]}ms * var(--k))` }} />
              <div className={styles.ring} style={{ animationDelay: `calc(${IMPACTS[i]}ms * var(--k))` }} />
              <div
                data-label
                className={styles.label}
                style={{ animationDelay: `calc(${IMPACTS[i]}ms * var(--k))` }}
              >
                {NAMES[i]}
              </div>
            </div>
          ))}
        </div>
      )}

      {showLayers && ballLive && (
        <div className={styles.ballAnchor} aria-hidden="true">
          <div className={styles.ballFade}>
            <div className={styles.ballX}>
              <div className={styles.ballY}>
                <div className={styles.ballSquash}>
                  <div className={styles.ball} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
