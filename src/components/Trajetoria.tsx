import { useEffect, useRef } from 'react'
import { trajetoria, type Marco } from '../data/site'
import { SectionTitle } from './SectionTitle'

const ROTULO_TIPO: Record<Marco['tipo'], string> = {
  estudo: 'estudo',
  produto: 'produto',
  direito: 'direito',
}

/** Linha do tempo vertical: o trilho se preenche conforme a rolagem e cada marco acende ao passar. */
export function Trajetoria() {
  const trilho = useRef<HTMLDivElement>(null)
  const lista = useRef<HTMLOListElement>(null)

  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = lista.current
        if (!el || !trilho.current) return
        const r = el.getBoundingClientRect()
        const meio = window.innerHeight * 0.55
        const p = Math.min(1, Math.max(0, (meio - r.top) / r.height))
        trilho.current.style.transform = `scaleY(${p})`
        el.querySelectorAll<HTMLElement>('[data-marco]').forEach((m) => {
          const top = m.getBoundingClientRect().top
          m.dataset.aceso = top < meio ? 'true' : 'false'
        })
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="trajetoria" aria-labelledby="t-trajetoria" className="px-site border-t border-line py-[clamp(64px,8vw,120px)]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle id="t-trajetoria" numero="03" rotulo="trajetória" titulo="Do Direito ao código." />
          <p className="reveal mt-6 max-w-[440px] text-[17px] leading-relaxed text-muted">
            De 2020 a 2026 entre escritórios, acordos e análise de risco. Hoje, a mesma cabeça escreve regra de negócio em código, com teste.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-2 font-mono text-[12px]">
            {(['estudo', 'produto', 'direito'] as const).map((t) => (
              <span key={t} className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-muted">
                <span
                  className="size-2 rounded-full"
                  style={{ background: t === 'estudo' ? 'var(--accent)' : t === 'produto' ? 'var(--roxo)' : 'var(--rosa)' }}
                  aria-hidden="true"
                />
                {ROTULO_TIPO[t]}
              </span>
            ))}
          </div>
        </div>

        <ol ref={lista} className="relative m-0 list-none p-0 pl-8 sm:pl-12">
          {/* trilho */}
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line sm:left-[11px]" />
          <div
            ref={trilho}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent via-roxo to-rosa sm:left-[11px]"
            style={{ transform: 'scaleY(0)' }}
          />
          {trajetoria.map((m, i) => {
            const cor = m.tipo === 'estudo' ? 'var(--accent)' : m.tipo === 'produto' ? 'var(--roxo)' : 'var(--rosa)'
            return (
              <li
                key={i}
                data-marco
                data-aceso="false"
                className="group/m relative pb-10 last:pb-0"
                style={{ ['--cor' as string]: cor }}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-8 grid size-4 place-items-center rounded-full border border-line-strong bg-bg transition-all duration-500 group-data-[aceso=true]/m:scale-110 group-data-[aceso=true]/m:border-[var(--cor)] sm:-left-12 sm:size-6"
                >
                  <span className="size-1.5 rounded-full bg-[var(--cor)] opacity-30 transition-opacity duration-500 group-data-[aceso=true]/m:opacity-100 sm:size-2" />
                </span>
                <div className="reveal rounded-2xl border border-transparent p-0 transition-colors duration-500 sm:p-5 sm:group-hover/m:border-line sm:group-hover/m:bg-bg-2/50">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[12px]">
                    <span className="text-[var(--cor)]">{m.ano}</span>
                    <span className="text-muted">· {ROTULO_TIPO[m.tipo]}</span>
                    {m.atual && (
                      <span className="rounded-full border border-[#28c840]/40 px-2 py-0.5 text-[#28c840]">agora</span>
                    )}
                  </div>
                  <h3 className="m-0 mt-2 text-[clamp(19px,2vw,24px)] leading-snug font-bold tracking-[-0.02em]">{m.titulo}</h3>
                  <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-muted">{m.sub}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
