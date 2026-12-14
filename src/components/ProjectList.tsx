import { useState } from 'react'
import { filtros, pad, projetos, type Filtro } from '../data/projetos'
import { ProjectBlock } from './ProjectBlock'

/** Os projetos, um bloco cada, com filtro por tipo. Cada projeto aparece uma única vez. */
export function ProjectList() {
  const [filtro, setFiltro] = useState<Filtro | 'todos'>('todos')
  const visiveis = projetos
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => filtro === 'todos' || p.filtros.includes(filtro))

  return (
    <div className="mt-12">
      <div className="reveal flex flex-wrap items-center justify-between gap-3 pb-2">
        <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-1.5 font-mono text-[12px]">
          {filtros.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filtro === f.id}
              onClick={() => setFiltro(f.id)}
              className={`min-h-9 rounded-full border px-3.5 transition-colors ${
                filtro === f.id ? 'border-fg bg-fg text-bg' : 'border-line text-muted hover:border-line-strong hover:text-fg'
              }`}
            >
              {f.rotulo}
            </button>
          ))}
        </div>
        <span className="font-mono text-[12px] text-muted" aria-live="polite">
          ({pad(visiveis.length)}) {visiveis.length === 1 ? 'projeto' : 'projetos'}
        </span>
      </div>

      {visiveis.map(({ p, i }, pos) => (
        <ProjectBlock key={p.slug} projeto={p} indice={i} lado={pos % 2 === 1} />
      ))}
    </div>
  )
}
