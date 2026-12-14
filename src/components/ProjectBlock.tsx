import { pad, projetos, type Projeto } from '../data/projetos'
import { BrowserWindow } from './BrowserWindow'
import { Scramble } from './Scramble'

export function ProjectBlock({ projeto, indice, lado }: { projeto: Projeto; indice: number; lado: boolean }) {
  const invertido = lado
  const total = pad(projetos.length)

  return (
    <article
      id={`p-${projeto.slug}`}
      aria-labelledby={`t-${projeto.slug}`}
      className="relative scroll-mt-24 border-t border-line py-[clamp(48px,7vw,96px)]"
    >
      {/* número gigante vazado ao fundo */}
      <span
        aria-hidden="true"
        className={`vazado pointer-events-none absolute top-6 hidden font-extrabold sm:block leading-none tracking-[-0.06em] select-none text-[clamp(120px,20vw,300px)] ${
          invertido ? 'left-0' : 'right-0'
        }`}
      >
        {pad(indice + 1)}
      </span>

      <div className={`relative flex flex-wrap items-center gap-x-14 gap-y-10 ${invertido ? 'flex-row-reverse' : ''}`}>
        <div className="reveal flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <span className="font-mono text-[13px] text-accent">
            {pad(indice + 1)} / {total} <span className="text-muted">· {projeto.categoria}</span>
          </span>
          <h3 id={`t-${projeto.slug}`} className="m-0 text-[clamp(36px,4.6vw,64px)] leading-none font-extrabold tracking-[-0.04em]">
            <span className="text-muted/60">/</span>
            <Scramble texto={projeto.slug} aoPassar duracao={500} />
          </h3>
          <p className="m-0 max-w-[500px] text-[17px] leading-relaxed text-muted">{projeto.descricao}</p>
          {projeto.papel && (
            <p className="m-0 max-w-[500px] border-l-2 border-accent pl-3.5 text-[15px] leading-relaxed text-fg/85">{projeto.papel}</p>
          )}
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Stack">
            {projeto.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[12px] text-muted">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex flex-wrap gap-2">
              {projeto.selos.map((s, i) => (
                <span
                  key={s}
                  className={`rounded px-3 py-1.5 font-mono text-[12px] font-medium ${
                    i === 0 ? 'bg-accent text-[#0b0b0c]' : 'border border-accent/50 text-accent'
                  }`}
                >
                  {i === 0 && projeto.filtros.includes('destaques') && <span aria-hidden="true">★ </span>}
                  {s}
                </span>
              ))}
            </div>
            {projeto.link.href ? (
              <a
                href={projeto.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cta border-b border-fg pb-0.5 font-mono text-[13px]"
              >
                {projeto.link.rotulo} <span className="seta">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-muted">
                <span aria-hidden="true">◌</span> {projeto.link.rotulo}
              </span>
            )}
            {projeto.demo && (
              <a
                href={projeto.demo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cta inline-flex items-center gap-1.5 border-b border-accent pb-0.5 font-mono text-[13px] text-accent"
              >
                <span aria-hidden="true">▶</span> {projeto.demo.rotulo} <span className="seta">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
        </div>

        <div className="reveal min-w-0 flex-[1.5_1_520px]" style={{ ['--d' as string]: '120ms' }}>
          <BrowserWindow projeto={projeto} />
        </div>
      </div>
    </article>
  )
}
