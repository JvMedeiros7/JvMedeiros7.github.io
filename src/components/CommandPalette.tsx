import { useEffect, useMemo, useRef, useState } from 'react'
import { pad, projetos } from '../data/projetos'
import { links, perfil } from '../data/site'
import { DESTAQUES, useDestaque, useTheme } from '../hooks/useTheme'
import { avisar, copiar } from '../lib/copiar'

type Comando = { id: string; grupo: string; rotulo: string; dica?: string; acao: () => void }

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

function irPara(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Menu de comandos (⌘K / Ctrl+K): navegar, abrir projetos, trocar tema e copiar o e-mail. */
export function CommandPalette({ aberto, fechar }: { aberto: boolean; fechar: () => void }) {
  const [busca, setBusca] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const listaRef = useRef<HTMLUListElement>(null)
  const voltarFoco = useRef<HTMLElement | null>(null)
  const { tema, alternar } = useTheme()
  const { cor, trocar } = useDestaque()

  const comandos = useMemo<Comando[]>(() => {
    const prox = DESTAQUES[(DESTAQUES.indexOf(cor.toLowerCase() as (typeof DESTAQUES)[number]) + 1) % DESTAQUES.length]
    return [
      { id: 'trabalho', grupo: 'ir para', rotulo: 'trabalho', dica: '01', acao: () => irPara('trabalho') },
      { id: 'metodo', grupo: 'ir para', rotulo: 'método', dica: '02', acao: () => irPara('metodo') },
      { id: 'trajetoria', grupo: 'ir para', rotulo: 'trajetória', dica: '03', acao: () => irPara('trajetoria') },
      { id: 'contato', grupo: 'ir para', rotulo: 'contato', dica: '04', acao: () => irPara('contato') },
      ...projetos.map((p, i) => ({
        id: `p-${p.slug}`,
        grupo: 'projetos',
        rotulo: `/${p.slug}`,
        dica: `${pad(i + 1)} · ${p.categoria}`,
        acao: () => irPara(`p-${p.slug}`),
      })),
      {
        id: 'tema',
        grupo: 'ações',
        rotulo: tema === 'dark' ? 'mudar para o tema claro' : 'mudar para o tema escuro',
        dica: 'tema',
        acao: () => alternar(),
      },
      { id: 'cor', grupo: 'ações', rotulo: 'trocar a cor de destaque', dica: prox, acao: () => trocar(prox) },
      {
        id: 'email',
        grupo: 'ações',
        rotulo: 'copiar e-mail',
        dica: perfil.email,
        acao: async () => {
          if (await copiar(perfil.email)) avisar('e-mail copiado')
        },
      },
      ...links.map((l) => ({
        id: l.href,
        grupo: 'links',
        rotulo: `abrir ${l.rotulo}`,
        dica: '↗',
        acao: () => window.open(l.href, '_blank', 'noopener,noreferrer'),
      })),
    ]
  }, [tema, alternar, cor, trocar])

  const filtrados = useMemo(() => {
    const q = normalizar(busca.trim())
    if (!q) return comandos
    return comandos.filter((c) => normalizar(`${c.grupo} ${c.rotulo} ${c.dica ?? ''}`).includes(q))
  }, [busca, comandos])

  useEffect(() => {
    if (!aberto) return
    voltarFoco.current = document.activeElement as HTMLElement
    setBusca('')
    setSel(0)
    const id = window.setTimeout(() => input.current?.focus(), 10)
    const html = document.documentElement
    const antes = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(id)
      html.style.overflow = antes
      voltarFoco.current?.focus?.()
    }
  }, [aberto])

  useEffect(() => setSel(0), [busca])

  useEffect(() => {
    listaRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  if (!aberto) return null

  const executar = (c: Comando) => {
    fechar()
    window.setTimeout(c.acao, 60)
  }

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((s) => (s + 1) % Math.max(1, filtrados.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((s) => (s - 1 + filtrados.length) % Math.max(1, filtrados.length))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const c = filtrados[sel]
      if (c) executar(c)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      fechar()
    } else if (e.key === 'Tab') {
      e.preventDefault() // mantém o foco no campo de busca
    }
  }

  let grupoAnterior = ''

  return (
    <div className="fixed inset-0 z-50 grid place-items-start justify-center px-4 pt-[12vh]" onKeyDown={teclas}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-[aparece_.2s_ease]" onClick={fechar} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu de comandos"
        className="relative w-[min(620px,100%)] overflow-hidden rounded-2xl border border-line-strong bg-bg shadow-2xl animate-[sobe_.28s_cubic-bezier(.22,1,.36,1)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <span className="font-mono text-accent" aria-hidden="true">
            ⌘
          </span>
          <input
            ref={input}
            autoFocus
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="buscar projeto, seção ou ação..."
            className="h-14 min-w-0 flex-1 bg-transparent font-mono text-[14px] text-fg outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="paleta-lista"
            aria-activedescendant={filtrados[sel] ? `cmd-${sel}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">esc</kbd>
        </div>
        <ul ref={listaRef} id="paleta-lista" role="listbox" className="m-0 max-h-[52vh] list-none overflow-y-auto p-2">
          {filtrados.length === 0 && <li className="px-3 py-8 text-center font-mono text-[13px] text-muted">nada por aqui.</li>}
          {filtrados.map((c, i) => {
            const cabecalho = c.grupo !== grupoAnterior
            grupoAnterior = c.grupo
            return (
              <li key={c.id} role="presentation">
                {cabecalho && (
                  <p className="m-0 px-3 pt-3 pb-1.5 font-mono text-[11px] text-muted" aria-hidden="true">
                    {c.grupo}
                  </p>
                )}
                <div
                  id={`cmd-${i}`}
                  role="option"
                  aria-selected={i === sel}
                  onMouseMove={() => setSel(i)}
                  onClick={() => executar(c)}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                    i === sel ? 'bg-fg/[.08] text-fg' : 'text-fg/80'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`text-accent transition-opacity ${i === sel ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
                      ›
                    </span>
                    {c.rotulo}
                  </span>
                  {c.dica && <span className="truncate font-mono text-[11px] text-muted">{c.dica}</span>}
                </div>
              </li>
            )
          })}
        </ul>
        <div className="flex gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted">
          <span>↑↓ navegar</span>
          <span>↵ abrir</span>
          <span>esc fechar</span>
        </div>
      </div>
    </div>
  )
}
