import type { ReactNode } from 'react'

/** Cabeçalho de seção: rótulo em mono com número e título grande. */
export function SectionTitle({
  id,
  numero,
  rotulo,
  titulo,
  lado,
}: {
  id: string
  numero: string
  rotulo: string
  titulo: ReactNode
  lado?: ReactNode
}) {
  return (
    <div className="reveal flex flex-wrap items-end justify-between gap-6">
      <div className="min-w-0">
        <p className="m-0 flex items-center gap-3 font-mono text-[13px] text-muted">
          <span className="text-accent">({numero})</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          {rotulo}
        </p>
        <h2 id={id} className="m-0 mt-4 max-w-[900px] text-[clamp(34px,5vw,68px)] leading-[1.02] font-extrabold tracking-[-0.04em]">
          {titulo}
        </h2>
      </div>
      {lado}
    </div>
  )
}
