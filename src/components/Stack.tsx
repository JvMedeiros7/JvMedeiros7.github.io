import { useState } from 'react'
import { projetos } from '../data/projetos'
import { corVisivel, icones } from '../data/icones'
import { stack, usadoNesteSite } from '../data/site'

function Logo({ nome, tamanho = 28 }: { nome: string; tamanho?: number }) {
  const ic = icones[nome]
  if (!ic) return null
  const cor = corVisivel(ic.cor)
  if (!ic.path)
    return (
      <span
        aria-hidden="true"
        className="grid place-items-center rounded-md font-mono font-bold text-[#0b0b0c]"
        style={{ width: tamanho, height: tamanho, background: ic.cor, fontSize: tamanho * 0.42 }}
      >
        {ic.sigla}
      </span>
    )
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={tamanho} height={tamanho} style={{ fill: cor }}>
      <path d={ic.path} />
    </svg>
  )
}

const todas = stack.flatMap((g) => g.itens.map((nome) => ({ nome, grupo: g.grupo })))
const usadoEm = (nome: string) => projetos.filter((p) => p.stack.includes(nome)).map((p) => p.slug)

function irPara(slug: string) {
  document.getElementById(`p-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Faixa dupla de logos (direções opostas) + grade filtrável que mostra onde cada tecnologia foi usada. */
export function Stack() {
  const [grupo, setGrupo] = useState<string>('todas')
  const visiveis = grupo === 'todas' ? todas : todas.filter((t) => t.grupo === grupo)
  const metade = Math.ceil(todas.length / 2)
  const linhas = [todas.slice(0, metade), todas.slice(metade)]

  return (
    <div className="mt-20 border-t border-line pt-14">
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="m-0 font-mono text-[13px] text-muted">stack</p>
          <h3 className="m-0 mt-3 text-[clamp(28px,3.6vw,48px)] leading-[1.05] font-extrabold tracking-[-0.035em]">
            Linguagens e ferramentas<span className="text-accent">.</span>
          </h3>
        </div>
        <p className="m-0 font-mono text-[12px] text-muted">
          {todas.length} tecnologias · {projetos.length} projetos
        </p>
      </div>

      {/* faixas de logos */}
      <div
        className="mt-10 -mx-[var(--pad)] flex flex-col gap-3"
        style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}
        aria-hidden="true"
      >
        {linhas.map((linha, l) => (
          <div key={l} className="letreiro-wrap overflow-hidden">
            <div className={`letreiro flex w-max ${l === 1 ? 'letreiro-rev' : ''}`} style={{ ['--dur' as string]: '55s' }}>
              {[0, 1].map((copia) => (
                <div key={copia} className="flex shrink-0 gap-3 pr-3">
                  {linha.map((t) => (
                    <span
                      key={t.nome}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-bg-2/70 px-5 py-3.5 text-[clamp(16px,1.6vw,20px)] font-bold tracking-[-0.02em] whitespace-nowrap"
                    >
                      <Logo nome={t.nome} tamanho={26} />
                      {t.nome}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* grade interativa */}
      <div className="mt-12 flex flex-wrap gap-1.5 font-mono text-[12px]" role="group" aria-label="Filtrar tecnologias">
        {['todas', ...stack.map((g) => g.grupo)].map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={grupo === g}
            onClick={() => setGrupo(g)}
            className={`min-h-9 rounded-full border px-3.5 transition-colors ${
              grupo === g ? 'border-fg bg-fg text-bg' : 'border-line text-muted hover:border-line-strong hover:text-fg'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-5">
        {visiveis.map((t, i) => {
          const ic = icones[t.nome]
          const onde = usadoEm(t.nome)
          return (
            <li
              key={t.nome}
              className="group/tec relative flex min-h-[150px] animate-[sobe_.5s_cubic-bezier(.22,1,.36,1)_both] flex-col gap-3 overflow-hidden rounded-2xl border border-line bg-bg-2/50 p-4 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[color:var(--marca)]"
              style={{ ['--marca' as string]: ic ? corVisivel(ic.cor) : 'var(--accent)', animationDelay: `${i * 30}ms` }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/tec:opacity-100"
                style={{
                  background:
                    'radial-gradient(220px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--marca) 22%, transparent), transparent 70%)',
                }}
              />
              <div className="relative flex items-start justify-between">
                <span className="transition-transform duration-500 group-hover/tec:scale-110 group-hover/tec:-rotate-6">
                  <Logo nome={t.nome} tamanho={34} />
                </span>
                <span className="font-mono text-[10px] text-muted">{t.grupo}</span>
              </div>
              <p className="relative m-0 text-[17px] font-bold tracking-[-0.02em]">{t.nome}</p>
              <div className="relative mt-auto flex flex-wrap gap-1">
                {onde.length ? (
                  onde.map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => irPara(slug)}
                      className="rounded-full border border-line px-2 py-0.5 font-mono text-[10.5px] text-muted transition-colors hover:border-[color:var(--marca)] hover:text-fg"
                      aria-label={`Ver o projeto ${slug}, que usa ${t.nome}`}
                    >
                      /{slug}
                    </button>
                  ))
                ) : usadoNesteSite.includes(t.nome) ? (
                  <span className="font-mono text-[10.5px] text-muted">usado neste site</span>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
