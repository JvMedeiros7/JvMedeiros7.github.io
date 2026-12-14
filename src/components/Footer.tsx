import { useState } from 'react'
import { links, perfil } from '../data/site'
import { DESTAQUES, useDestaque } from '../hooks/useTheme'
import { useRecifeTime } from '../hooks/useRecifeTime'
import { avisar, copiar } from '../lib/copiar'
import { Marquee } from './Marquee'

export function Footer() {
  const hora = useRecifeTime()
  const { cor, trocar } = useDestaque()
  const [copiado, setCopiado] = useState(false)

  const copiarEmail = async () => {
    if (await copiar(perfil.email)) {
      setCopiado(true)
      avisar('e-mail copiado')
      window.setTimeout(() => setCopiado(false), 1800)
    }
  }

  return (
    <footer id="contato" aria-labelledby="t-contato" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{ background: 'linear-gradient(90deg, var(--roxo), var(--accent), var(--rosa))' }}
      />

      <div className="px-site relative pt-[clamp(72px,10vw,140px)]">
        <p className="reveal m-0 flex items-center gap-3 font-mono text-[13px] text-muted">
          <span className="text-accent">(04)</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          contato
        </p>
        <h2 id="t-contato" className="reveal m-0 mt-4 text-[clamp(44px,8vw,120px)] leading-[0.92] font-extrabold tracking-[-0.045em]">
          vamos
          <br />
          conversar<span className="text-accent">?</span>
        </h2>

        <div className="reveal mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${perfil.email}`}
            className="sublinha min-w-0 text-[clamp(22px,4.4vw,60px)] leading-tight font-bold tracking-[-0.03em] break-all"
          >
            {perfil.email}
          </a>
          <button
            type="button"
            onClick={copiarEmail}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 font-mono text-[12px] text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <span aria-hidden="true">{copiado ? '✓' : '⧉'}</span>
            {copiado ? 'copiado' : 'copiar e-mail'}
          </button>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-8 font-mono text-[13px] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="m-0 mb-3 text-[12px] text-muted">links</p>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="cta sublinha">
                    {l.rotulo} <span className="seta">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="m-0 mb-3 text-[12px] text-muted">base</p>
            <p className="m-0 leading-relaxed">
              {perfil.local}
              <br />
              <span className="text-muted">agora são {hora} por aqui</span>
            </p>
          </div>
          <div>
            <p className="m-0 mb-3 text-[12px] text-muted">cor de destaque</p>
            <div className="flex gap-2" role="radiogroup" aria-label="Cor de destaque">
              {DESTAQUES.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={cor.toLowerCase() === c}
                  aria-label={`Usar a cor ${c}`}
                  onClick={() => trocar(c)}
                  className={`size-7 rounded-full border-2 transition-transform hover:scale-110 ${
                    cor.toLowerCase() === c ? 'border-fg' : 'border-transparent'
                  }`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
          <div className="lg:text-right">
            <p className="m-0 mb-3 text-[12px] text-muted">navegação</p>
            <a href="#topo" className="cta sublinha">
              voltar ao topo <span className="seta inline-block -rotate-90">→</span>
            </a>
          </div>
        </div>
      </div>

      <Marquee duracao={30} className="mt-16 border-t border-line py-6 select-none">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="vazado flex items-center gap-8 pr-8 text-[clamp(64px,12vw,180px)] leading-none font-extrabold tracking-[-0.05em]"
          >
            jv.medeiros <span className="text-accent [-webkit-text-stroke:0]">✳</span>
          </span>
        ))}
      </Marquee>

      <div className="px-site flex flex-wrap justify-between gap-3 border-t border-line py-6 font-mono text-[12px] text-muted">
        <span>© 2026 {perfil.nome}</span>
        <span>feito em recife com React, Vite e Tailwind</span>
      </div>
    </footer>
  )
}
