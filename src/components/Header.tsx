import { useEffect, useRef, useState } from 'react'
import { perfil, secoes } from '../data/site'
import { useTheme } from '../hooks/useTheme'
import { useRecifeTime } from '../hooks/useRecifeTime'
import { Scramble } from './Scramble'

function useSecaoAtiva() {
  const [ativa, setAtiva] = useState<string>('')
  useEffect(() => {
    // observa todas as seções (inclusive as que não estão no menu) para o destaque não "grudar"
    const alvos = Array.from(document.querySelectorAll<HTMLElement>('main section[id], footer[id]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAtiva(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    alvos.forEach((a) => io.observe(a))
    const topo = () => window.scrollY < 200 && setAtiva('')
    window.addEventListener('scroll', topo, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', topo)
    }
  }, [])
  return ativa
}

export function Header({ abrirPaleta }: { abrirPaleta: () => void }) {
  const { tema, alternar } = useTheme()
  const hora = useRecifeTime()
  const ativa = useSecaoAtiva()
  const barra = useRef<HTMLDivElement>(null)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const p = max > 0 ? window.scrollY / max : 0
        if (barra.current) barra.current.style.transform = `scaleX(${p})`
        setRolou(window.scrollY > 24)
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b font-mono text-[13px] transition-[background-color,border-color,backdrop-filter] duration-500 ${
        rolou ? 'border-line bg-bg/75 backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="px-site flex h-[68px] items-center justify-between gap-4">
        <a href="#topo" className="group flex items-center gap-2 font-medium" aria-label="jv.medeiros, voltar ao topo">
          <span className="grid size-6 place-items-center rounded-md bg-accent text-[11px] font-bold text-[#0b0b0c] transition-transform duration-500 group-hover:rotate-[-8deg]">
            jv
          </span>
          <Scramble texto={perfil.apelido} aoPassar className="hidden sm:inline" />
        </a>

        <span className="hidden items-center gap-2 text-muted lg:flex" title="Hora local em Recife">
          <span className="pulso size-1.5 rounded-full bg-[#28c840]" aria-hidden="true" />
          recife {hora}
        </span>

        <nav aria-label="Seções" className="flex items-center gap-1 sm:gap-2">
          {secoes.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={ativa === s.id ? 'true' : undefined}
              className={`relative hidden rounded-full px-3 py-2 transition-colors sm:block ${
                ativa === s.id ? 'text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {ativa === s.id && <span className="absolute inset-0 -z-10 rounded-full bg-fg/[.07]" aria-hidden="true" />}
              <Scramble texto={s.rotulo} aoPassar duracao={420} />
            </a>
          ))}
          <button
            type="button"
            onClick={abrirPaleta}
            className="flex min-h-9 items-center gap-2 rounded-full border border-line px-3 text-muted transition-colors hover:border-line-strong hover:text-fg"
            aria-label="Abrir menu de comandos"
            aria-keyshortcuts={mac ? 'Meta+K' : 'Control+K'}
          >
            <span className="sm:hidden">menu</span>
            <kbd className="hidden font-mono sm:inline">{mac ? '⌘' : 'ctrl'} K</kbd>
          </button>
          <button
            type="button"
            onClick={(e) => alternar({ x: e.clientX, y: e.clientY })}
            aria-label={tema === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
            className="grid size-9 place-items-center rounded-full border border-line transition-colors hover:border-line-strong"
          >
            <span
              aria-hidden="true"
              className="block size-3.5 rounded-full border border-fg transition-all duration-500"
              style={{
                background: tema === 'dark' ? 'transparent' : 'var(--fg)',
                boxShadow: tema === 'dark' ? 'inset -4px -1px 0 0 var(--fg)' : 'none',
              }}
            />
          </button>
        </nav>
      </div>
      <div className="h-px origin-left bg-accent" ref={barra} style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
    </header>
  )
}
