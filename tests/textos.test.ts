import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { projetos } from '../src/data/projetos'

/** Regra do projeto: nenhum travessão como pontuação nos textos do site. */
function arquivos(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? arquivos(p) : /\.(tsx?|html)$/.test(f) ? [p] : []
  })
}

describe('textos do site', () => {
  const fontes = [...arquivos('src'), 'index.html']

  it.each(fontes)('%s não usa travessão (— ou –)', (f) => {
    expect(readFileSync(f, 'utf-8')).not.toMatch(/[—–]/)
  })

  it.each(fontes)('%s não usa " - " como pontuação dentro de strings', (f) => {
    const strings = readFileSync(f, 'utf-8').match(/'[^'\n]*'|"[^"\n]*"|>[^<>{}\n]+</g) ?? []
    for (const s of strings) expect(s).not.toMatch(/\p{L} - \p{L}/u)
  })
})

describe('projetos', () => {
  it('são oito, com slugs únicos e três telas cada', () => {
    expect(projetos).toHaveLength(8)
    expect(new Set(projetos.map((p) => p.slug)).size).toBe(8)
    for (const p of projetos) expect(p.telas.length).toBeGreaterThanOrEqual(3)
  })

  it('todas as telas existem em public/', () => {
    for (const p of projetos)
      for (const t of p.telas) {
        expect(statSync(join('public', t.src)).isFile()).toBe(true)
        if (t.tipo === 'video') expect(statSync(join('public', t.poster)).isFile()).toBe(true)
      }
  })

  it('links externos usam https', () => {
    for (const p of projetos) if (p.link.href) expect(p.link.href).toMatch(/^https:\/\//)
  })
})
