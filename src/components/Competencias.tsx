import { useEffect, useState } from 'react'
import { competencias } from '../data/site'
import { Stack } from './Stack'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionTitle } from './SectionTitle'

/** Mini terminal que "digita" as linhas quando aparece na tela. */
function Terminal({ linhas }: { linhas: string[] }) {
  const reduz = useReducedMotion()
  const [ref, visto] = useInView<HTMLDivElement>({ once: true, threshold: 0.6 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!visto) return
    if (reduz) {
      setN(linhas.length)
      return
    }
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setN(i)
      if (i >= linhas.length) window.clearInterval(id)
    }, 380)
    return () => window.clearInterval(id)
  }, [visto, reduz, linhas.length])

  return (
    <div ref={ref} aria-hidden="true" className="mt-auto rounded-lg border border-line bg-bg/60 p-3.5 font-mono text-[12px] leading-[1.9]">
      {linhas.map((l, i) => (
        <div
          key={l}
          className={`transition-all duration-500 ${i < n ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'} ${
            l.startsWith('✓') ? 'text-[#28c840]' : l.startsWith('+') ? 'text-accent' : 'text-muted'
          }`}
        >
          {l}
        </div>
      ))}
      <span className={`inline-block h-3.5 w-2 translate-y-0.5 bg-accent ${n >= linhas.length ? 'animate-pulse' : ''}`} />
    </div>
  )
}

export function Competencias() {
  return (
    <section id="metodo" aria-labelledby="t-metodo" className="px-site border-t border-line py-[clamp(64px,8vw,120px)]">
      <SectionTitle
        id="t-metodo"
        numero="02"
        rotulo="método"
        titulo={
          <>
            Entendo o problema antes de escrever a solução.
            <br />
            <span className="text-muted">E só entrego o que foi testado.</span>
          </>
        }
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {competencias.map((c, i) => (
          <article
            key={c.titulo}
            className="reveal group relative flex min-h-[320px] flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-bg-2/60 p-6 transition-colors duration-500 hover:border-line-strong"
            style={{ ['--d' as string]: `${i * 90}ms` }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40"
              style={{ background: 'linear-gradient(140deg, var(--roxo), var(--accent), var(--rosa))' }}
            />
            <span className="font-mono text-[12px] text-accent">0{i + 1}</span>
            <h3 className="m-0 text-[24px] leading-tight font-bold tracking-[-0.02em]">{c.titulo}</h3>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{c.texto}</p>
            <Terminal linhas={c.terminal} />
          </article>
        ))}
      </div>

      <Stack />
    </section>
  )
}
