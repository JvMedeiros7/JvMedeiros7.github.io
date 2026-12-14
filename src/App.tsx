import { useCallback, useEffect, useState } from 'react'
import { CommandPalette } from './components/CommandPalette'
import { Competencias } from './components/Competencias'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Preloader } from './components/Preloader'
import { SectionTitle } from './components/SectionTitle'
import { Toast } from './components/Toast'
import { Trajetoria } from './components/Trajetoria'
import { ProjectList } from './components/ProjectList'
import { stack } from './data/site'
import { useRevealAll } from './hooks/useInView'

function deveAbrir() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem('jv-abertura') !== '1'
  } catch {
    return false
  }
}

const tecnologias = [...new Set(stack.flatMap((g) => g.itens))]

export default function App() {
  const [abertura, setAbertura] = useState(deveAbrir)
  const [paleta, setPaleta] = useState(false)

  const terminarAbertura = useCallback(() => {
    try {
      sessionStorage.setItem('jv-abertura', '1')
    } catch {
      /* modo privado */
    }
    setAbertura(false)
  }, [])

  useRevealAll(abertura)

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaleta((v) => !v)
      } else if (e.key === '/' && !paleta && !(e.target as HTMLElement).closest('input, textarea')) {
        e.preventDefault()
        setPaleta(true)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [paleta])

  useEffect(() => {
    console.log(
      '%cjv.medeiros%c\nolá, dev. o código deste site é React + Vite + Tailwind.\naperte ⌘K (ou Ctrl+K) para navegar pelo teclado.',
      'font: 800 28px "Inter Tight", sans-serif; color: #3d8bff',
      'font: 12px "JetBrains Mono", monospace; color: inherit',
    )
  }, [])

  return (
    <>
      <a
        href="#trabalho"
        className="sr-only-focusable fixed top-3 left-3 z-[90] rounded-full bg-accent px-4 py-2 font-mono text-[13px] text-[#0b0b0c]"
      >
        pular para os projetos
      </a>
      {abertura && <Preloader aoTerminar={terminarAbertura} />}
      <Header abrirPaleta={() => setPaleta(true)} />

      <main>
        <Hero pronto={!abertura} />

        <Marquee rotulo="Tecnologias" duracao={50} className="border-b border-line py-4">
          {tecnologias.map((t) => (
            <span key={t} className="flex items-center gap-6 pr-6 font-mono text-[13px] text-muted">
              {t} <span className="text-accent" aria-hidden="true">✳</span>
            </span>
          ))}
        </Marquee>

        <section id="trabalho" aria-labelledby="t-trabalho" className="px-site pt-[clamp(64px,8vw,120px)]">
          <SectionTitle
            id="t-trabalho"
            numero="01"
            rotulo="trabalho"
            titulo={
              <>
                Projetos selecionados<span className="text-accent">.</span>
              </>
            }
            lado={
              <p className="reveal m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">
                Oito projetos entre faculdade, residência e produtos próprios. Três premiados e um escolhido para o CODAY do Porto Digital.
              </p>
            }
          />
          <ProjectList />
        </section>

        <Competencias />
        <Trajetoria />
      </main>

      <Footer />
      <CommandPalette aberto={paleta} fechar={() => setPaleta(false)} />
      <Toast />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
