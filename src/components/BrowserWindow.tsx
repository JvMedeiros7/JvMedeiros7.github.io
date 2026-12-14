import { useEffect, useRef, useState } from 'react'
import type { Projeto } from '../data/projetos'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'

/** Tempo padrão de cada tela, igual em todos os projetos. */
export const INTERVALO = 7000

/**
 * Janela de navegador com as telas do projeto: imagens ou clipes curtos (mudos, em loop).
 * Troca sozinha a cada INTERVALO; setas e bolinhas trocam na mão.
 * Hover, foco ou sair da tela pausam. Inclina em 3D seguindo o cursor.
 */
export function BrowserWindow({ projeto }: { projeto: Projeto }) {
  const reduz = useReducedMotion()
  const [ref, naTela] = useInView<HTMLDivElement>({ threshold: 0.35 })
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [ciclo, setCiclo] = useState(0)
  const tilt = useRef<HTMLDivElement>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const restante = useRef(INTERVALO)
  const inicio = useRef(0)
  const total = projeto.telas.length

  const rodando = naTela && !pausado && !reduz

  // relógio que respeita pausa: guarda o tempo que faltava
  useEffect(() => {
    if (!rodando) return
    inicio.current = performance.now()
    const id = window.setTimeout(() => {
      restante.current = INTERVALO
      setAtual((a) => (a + 1) % total)
      setCiclo((c) => c + 1)
    }, restante.current)
    return () => {
      window.clearTimeout(id)
      restante.current = Math.max(0, restante.current - (performance.now() - inicio.current))
    }
  }, [rodando, ciclo, total])

  // só o clipe da tela ativa toca, e só quando a janela está na tela
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return
      if (i === atual && naTela && !reduz) {
        if (v.paused) void v.play().catch(() => {})
      } else {
        v.pause()
        if (i !== atual) v.currentTime = 0
      }
    })
  }, [atual, naTela, reduz])

  const irPara = (i: number) => {
    restante.current = INTERVALO
    setAtual(((i % total) + total) % total)
    setCiclo((c) => c + 1)
  }

  const mover = (e: React.PointerEvent) => {
    if (reduz || e.pointerType !== 'mouse' || !tilt.current) return
    const r = tilt.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    tilt.current.style.setProperty('--rx', `${(0.5 - y) * 5}deg`)
    tilt.current.style.setProperty('--ry', `${(x - 0.5) * 7}deg`)
    tilt.current.style.setProperty('--gx', `${x * 100}%`)
    tilt.current.style.setProperty('--gy', `${y * 100}%`)
  }
  const sair = () => {
    setPausado(false)
    tilt.current?.style.setProperty('--rx', '0deg')
    tilt.current?.style.setProperty('--ry', '0deg')
  }

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') irPara(atual + 1)
    else if (e.key === 'ArrowLeft') irPara(atual - 1)
  }

  const midia = projeto.telas[atual]

  return (
    <div ref={ref} className="[perspective:1400px]">
      <div
        ref={tilt}
        onPointerEnter={() => setPausado(true)}
        onPointerMove={mover}
        onPointerLeave={sair}
        onFocusCapture={() => setPausado(true)}
        onBlurCapture={() => setPausado(false)}
        onKeyDown={teclas}
        className="group/tela relative overflow-hidden rounded-xl border border-line bg-[#16161a] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5"
        style={{
          transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
          boxShadow: '0 30px 80px var(--shadow)',
        }}
      >
        <div className="flex items-center gap-2 border-b border-white/[.08] bg-[#1d1d22] px-3.5 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2.5 flex min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-md bg-[#121216] px-2.5 py-1.5 font-mono text-[12px] text-[#8b8b92]">
            <span aria-hidden="true" className="text-[10px]">{projeto.link.href ? '🔒' : '◌'}</span>
            <span className="truncate">{projeto.endereco}</span>
          </span>
          {midia.tipo === 'video' && (
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[#ff5f57] sm:flex" aria-hidden="true">
              <span className="size-1.5 animate-pulse rounded-full bg-[#ff5f57]" /> clipe
            </span>
          )}
          <span className="hidden font-mono text-[11px] text-[#8b8b92] tabular-nums sm:inline" aria-hidden="true">
            {atual + 1}/{total}
          </span>
        </div>

        <div
          className="relative aspect-[16/10] overflow-hidden bg-[#0e0e11]"
          role="group"
          aria-roledescription="carrossel"
          aria-label={`Telas do projeto ${projeto.slug}`}
        >
          {projeto.telas.map((m, i) =>
            m.tipo === 'video' ? (
              <video
                key={m.src}
                ref={(el) => {
                  videos.current[i] = el
                }}
                src={m.src}
                poster={m.poster}
                muted
                loop
                playsInline
                preload={i === 0 ? 'metadata' : 'none'}
                aria-label={m.legenda ?? `Clipe ${i + 1} do projeto ${projeto.slug}`}
                aria-hidden={i !== atual}
                className={`tela-slide ${i === atual ? 'ativa' : ''}`}
              />
            ) : (
              <img
                key={m.src}
                src={m.src}
                alt={m.legenda ?? `Tela ${i + 1} do projeto ${projeto.slug}`}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                aria-hidden={i !== atual}
                className={`tela-slide ${i === atual ? 'ativa' : ''}`}
              />
            ),
          )}
          {/* brilho que segue o cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/tela:opacity-100"
            style={{ background: 'radial-gradient(500px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.10), transparent 45%)' }}
          />
          {midia.legenda && (
            <p className="absolute bottom-3 left-3 m-0 max-w-[60%] truncate rounded-full bg-black/55 px-3 py-1.5 font-mono text-[11px] text-white/85 backdrop-blur">
              {midia.legenda}
            </p>
          )}
          {/* controles: voltar, bolinhas, avançar */}
          <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/55 p-1 text-white backdrop-blur">
            <button
              type="button"
              onClick={() => irPara(atual - 1)}
              aria-label="Tela anterior"
              className="grid size-7 place-items-center rounded-full font-mono text-[13px] transition-colors hover:bg-white/15"
            >
              ‹
            </button>
            {projeto.telas.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => irPara(i)}
                aria-label={`Mostrar tela ${i + 1}`}
                aria-pressed={i === atual}
                className="grid h-7 place-items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === atual ? 'w-5 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/80'
                  }`}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => irPara(atual + 1)}
              aria-label="Próxima tela"
              className="grid size-7 place-items-center rounded-full font-mono text-[13px] transition-colors hover:bg-white/15"
            >
              ›
            </button>
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-white/[.08]">
            {!reduz && (
              <div
                key={ciclo}
                className={`barra h-full bg-accent ${rodando ? '' : 'pausada'}`}
                style={{ ['--dur' as string]: `${INTERVALO}ms` }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
