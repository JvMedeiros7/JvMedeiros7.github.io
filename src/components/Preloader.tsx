import { useEffect, useState } from 'react'
import { simbolos } from '../data/site'

const DURACAO = 1300

/**
 * Abertura curta: contador de 000 a 100 com símbolos girando.
 * Só aparece na primeira visita da sessão e nunca com movimento reduzido.
 */
export function Preloader({ aoTerminar }: { aoTerminar: () => void }) {
  const [n, setN] = useState(0)
  const [saindo, setSaindo] = useState(false)
  const [sim, setSim] = useState(simbolos[0])

  useEffect(() => {
    const inicio = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - inicio) / DURACAO)
      const e = 1 - Math.pow(1 - p, 3)
      setN(Math.round(e * 100))
      setSim(simbolos[Math.floor(t / 70) % simbolos.length])
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setSaindo(true)
        window.setTimeout(aoTerminar, 650)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [aoTerminar])

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[80] flex flex-col justify-between bg-bg p-[var(--pad)] font-mono text-[13px] transition-[clip-path] duration-[650ms] ease-[cubic-bezier(.76,0,.24,1)] ${
        saindo ? '[clip-path:inset(0_0_100%_0)]' : '[clip-path:inset(0_0_0_0)]'
      }`}
    >
      <div className="flex justify-between text-muted">
        <span>jv.medeiros</span>
        <span>recife, pe</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <span className="text-[clamp(28px,5vw,56px)] text-accent">{sim}</span>
        <span className="text-[clamp(72px,16vw,220px)] leading-[0.8] font-sans font-extrabold tracking-[-0.05em] tabular-nums">
          {String(n).padStart(3, '0')}
        </span>
      </div>
      <div className="h-px w-full bg-line">
        <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </div>
  )
}
