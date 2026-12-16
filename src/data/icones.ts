import {
  siAstro, siC, siCloudflare, siExpress, siGit, siGreensock, siHaskell, siJavascript, siJsonwebtokens,
  siNodedotjs, siOpenjdk, siPostgresql, siPrisma, siPython, siRailway, siRaylib, siReact, siSpringboot, siTailwindcss,
  siTypescript, siVercel, siVite, siVitest, siWebgl,
} from 'simple-icons'

export type Icone = { path?: string; cor: string; sigla?: string }

const de = (i: { path: string; hex: string }): Icone => ({ path: i.path, cor: `#${i.hex}` })
/** Salesforce não tem ícone livre: usa a sigla com o azul da marca. */
const sf = (sigla: string): Icone => ({ cor: '#00A1E0', sigla })

export const icones: Record<string, Icone> = {
  React: de(siReact),
  TypeScript: de(siTypescript),
  JavaScript: de(siJavascript),
  Astro: de(siAstro),
  Vite: de(siVite),
  'Tailwind CSS': de(siTailwindcss),
  GSAP: de(siGreensock),
  WebGL: de(siWebgl),
  'Node.js': de(siNodedotjs),
  Express: de(siExpress),
  PostgreSQL: de(siPostgresql),
  Prisma: de(siPrisma),
  JWT: de(siJsonwebtokens),
  Java: { path: siOpenjdk.path, cor: '#F89820' },
  'Spring Boot': de(siSpringboot),
  C: de(siC),
  raylib: de(siRaylib),
  Haskell: de(siHaskell),
  Python: de(siPython),
  Salesforce: sf('SF'),
  Apex: sf('Ax'),
  Flows: sf('Fl'),
  Vitest: de(siVitest),
  GitFlow: de(siGit),
  Vercel: de(siVercel),
  Railway: de(siRailway),
  Cloudflare: de(siCloudflare),
}

/** Cores de marca muito escuras somem no fundo escuro: nesses casos usa a cor do texto. */
export function corVisivel(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.28 ? 'var(--fg)' : hex
}
