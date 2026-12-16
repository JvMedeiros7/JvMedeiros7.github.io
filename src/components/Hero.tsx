import { useEffect, useRef } from 'react'
import { perfil } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Scramble } from './Scramble'
import { SymbolField } from './SymbolField'

export function Hero({ pronto }: { pronto: boolean }) {
  const reduz = useReducedMotion()
  const fotoRef = useRef<HTMLDivElement>(null)

  // a foto acompanha o cursor de leve (paralaxe)
  useEffect(() => {
    if (reduz) return
    const el = fotoRef.current
    if (!el) return
    let raf = 0
    const on = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2
        const y = (e.clientY / window.innerHeight - 0.5) * 2
        el.style.setProperty('--px', `${x}`)
        el.style.setProperty('--py', `${y}`)
      })
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => {
      window.removeEventListener('pointermove', on)
      cancelAnimationFrame(raf)
    }
  }, [reduz])

  const entra = (d: number) => ({
    className: `transition-all duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] ${pronto ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`,
    style: { transitionDelay: `${d}ms` },
  })

  return (
    <section id="topo" className="relative overflow-hidden border-b border-line pt-[68px]">
      <SymbolField />
      {/* vinheta para o texto respirar sobre os símbolos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 22% 55%, var(--bg) 10%, transparent 70%)' }}
      />

      <div className="px-site relative flex min-h-[calc(100svh-68px)] flex-wrap items-end justify-between gap-x-10 gap-y-4 pt-[clamp(48px,9vw,120px)]">
        <div className="min-w-0 flex-[1_1_560px] pb-16 sm:pb-[72px]">
          <div {...entra(0)}>
            <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[12px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-3 py-1.5 backdrop-blur">
                <span className="pulso size-1.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                {perfil.status}
              </span>
            </div>
            <p className="mb-5 font-mono text-[13px] text-muted">{perfil.local}</p>
          </div>

          <h1 className="m-0 text-[clamp(52px,9.4vw,150px)] leading-[0.88] font-extrabold tracking-[-0.045em]">
            <span className="sr-only">{perfil.nome}</span>
            <span aria-hidden="true" className="block">
              <span {...entra(120)} className={`${entra(120).className} block`}>
                {pronto ? <Scramble texto="joão vitor" aoMontar atraso={150} duracao={900} /> : 'joão vitor'}
              </span>
              <span {...entra(240)} className={`${entra(240).className} block`}>
                {pronto ? <Scramble texto="de medeiros" aoMontar atraso={300} duracao={1000} /> : 'de medeiros'}
                <span className="text-accent">.</span>
              </span>
            </span>
          </h1>

          <div {...entra(360)} className={`${entra(360).className} mt-8`}>
            <p className="m-0 text-[clamp(24px,2.7vw,38px)] leading-[1.1] font-bold tracking-[-0.03em]">
              {perfil.cargo}
            </p>
            <p className="m-0 mt-3 text-[clamp(16px,1.5vw,20px)] leading-[1.4]">
              Estudo {perfil.formacao.curso} na{' '}
              <span className="font-bold whitespace-nowrap text-accent">{perfil.formacao.escola}</span>
            </p>
          </div>

          <p {...entra(420)} className={`${entra(420).className} mt-5 max-w-[560px] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-muted`}>
            {perfil.bio}
          </p>

          <div {...entra(560)} className={`${entra(560).className} mt-9 flex flex-wrap items-center gap-3 font-mono text-[13px]`}>
            <a
              href="#trabalho"
              className="cta group inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 text-bg transition-transform hover:-translate-y-0.5"
            >
              ver projetos <span className="seta">↓</span>
            </a>
            <a
              href="#contato"
              className="cta inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 transition-colors hover:border-line-strong"
            >
              falar comigo <span className="seta">→</span>
            </a>
          </div>
        </div>

        {/* foto: círculo em degradê, anel girando e luz roxa */}
        <div
          ref={fotoRef}
          {...entra(200)}
          className={`${entra(200).className} relative mx-auto w-[min(440px,88vw)] flex-none self-end lg:mx-0`}
          style={{ ...entra(200).style, ['--px' as string]: 0, ['--py' as string]: 0 }}
        >
          <div
            aria-hidden="true"
            className="blob absolute top-[6%] left-[-12%] h-[110%] w-[124%] opacity-35 blur-[80px]"
            style={{ background: 'linear-gradient(140deg, var(--roxo) 0%, var(--accent) 50%, var(--rosa) 100%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute top-[7%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full transition-transform duration-700 ease-out"
            style={{
              background: 'radial-gradient(circle at 35% 30%, var(--rosa) 0%, var(--roxo) 38%, var(--accent) 70%)',
              maskImage: 'radial-gradient(circle, #000 52%, transparent 71%)',
              WebkitMaskImage: 'radial-gradient(circle, #000 52%, transparent 71%)',
              translate: 'calc(-50% + var(--px) * -10px) calc(var(--py) * -8px)',
            }}
          />
          <div
            aria-hidden="true"
            className="gira absolute top-[5%] left-[3%] aspect-square w-[94%] rounded-full border border-dashed border-accent opacity-60"
          />
          <div
            aria-hidden="true"
            className="gira-rev absolute top-[1%] left-[-1%] aspect-square w-[102%] rounded-full opacity-50"
            style={{ border: '1px dotted var(--line-strong)' }}
          />
          <img
            src={perfil.foto}
            alt="Foto de João Vitor de Medeiros"
            width={686}
            height={708}
            fetchPriority="high"
            className="relative block h-auto w-full transition-transform duration-700 ease-out"
            style={{
              filter: 'drop-shadow(0 0 22px rgba(124,92,255,.45))',
              maskImage: 'linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)',
              translate: 'calc(var(--px) * 8px) calc(var(--py) * 5px)',
            }}
          />
          {/* etiqueta flutuante estilo código */}
          <span
            aria-hidden="true"
            className="absolute top-[44%] left-[-10%] hidden -rotate-3 rounded-md border border-line bg-bg/80 px-2.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur sm:block"
          >
            <span className="text-accent">const</span> jv = <span className="text-fg">'dev full stack'</span>
          </span>
        </div>
      </div>
    </section>
  )
}
