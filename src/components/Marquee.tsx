import type { ReactNode } from 'react'

/** Faixa que corre na horizontal. Pausa no hover. O conteúdo é duplicado para emendar sem corte. */
export function Marquee({
  children,
  duracao = 40,
  className = '',
  rotulo,
}: {
  children: ReactNode
  duracao?: number
  className?: string
  /** sem rótulo, a faixa é decorativa e fica oculta para leitores de tela */
  rotulo?: string
}) {
  return (
    <div
      className={`letreiro-wrap overflow-hidden ${className}`}
      role={rotulo ? 'region' : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
    >
      <div className="letreiro flex w-max" style={{ ['--dur' as string]: `${duracao}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
