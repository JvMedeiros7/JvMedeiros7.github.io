export const perfil = {
  nome: 'joão vitor de medeiros',
  apelido: 'jv.medeiros',
  local: 'recife, pe',
  cargo: 'desenvolvedor full stack',
  formacao: { curso: 'Análise e Desenvolvimento de Sistemas', escola: 'CESAR School' },
  bio: 'Construo produtos web de ponta a ponta com TypeScript, React, Node.js e PostgreSQL. Foram oito projetos em 2026, três deles premiados.',
  status: 'aberto a vagas para 2027',
  email: 'jvmedeiros7@hotmail.com',
  foto: '/img/perfil/jv-perfil-estudio.png',
}

export const links = [
  { rotulo: 'github', href: 'https://github.com/JvMedeiros7' },
  { rotulo: 'linkedin', href: 'https://linkedin.com/in/jvmedeiros7' },
  { rotulo: 'demedeirosadv.com.br', href: 'https://www.demedeirosadv.com.br/' },
  { rotulo: 'dezdose.com.br', href: 'https://www.dezdose.com.br/' },
]

export const secoes = [
  { id: 'trabalho', rotulo: 'trabalho' },
  { id: 'trajetoria', rotulo: 'trajetória' },
  { id: 'contato', rotulo: 'contato' },
] as const

export type Marco = {
  ano: string
  tipo: 'estudo' | 'produto' | 'direito'
  titulo: string
  sub: string
  atual?: boolean
}

export const trajetoria: Marco[] = [
  {
    ano: '2026',
    tipo: 'estudo',
    titulo: 'Análise e Desenvolvimento de Sistemas, CESAR School',
    sub: 'Monitor de Projetos 1. Oito projetos no ano. Conclusão prevista em 2028.1.',
    atual: true,
  },
  {
    ano: '2026',
    tipo: 'produto',
    titulo: 'Residência Tecnológica Porto Digital',
    sub: 'Co-fundador e dev full stack do Ponte Cultural. 2º lugar no DemoDay.',
    atual: true,
  },
  {
    ano: '2026',
    tipo: 'produto',
    titulo: 'Sistema de Gestão Jurídica em produção',
    sub: 'Primeiro produto full stack de ponta a ponta.',
  },
  {
    ano: '2023 a 2026',
    tipo: 'direito',
    titulo: 'Advogado e desenvolvedor de soluções internas',
    sub: 'Stival, Aguiar e Cavalcanti. Automações em Python e agentes de IA.',
  },
  {
    ano: '2022',
    tipo: 'direito',
    titulo: 'Assistente Jurídico e Líder de Acordos',
    sub: 'Queiroz Cavalcanti. Gestão de equipe por dados.',
  },
  {
    ano: '2020 a 2021',
    tipo: 'direito',
    titulo: 'Estágio jurídico',
    sub: 'Borba e Van Der Ley. Análise preditiva de risco.',
  },
  {
    ano: 'base',
    tipo: 'estudo',
    titulo: 'Direito (UNICAP) e pós em Direito Contratual (UFPE, em curso)',
    sub: 'A base que hoje vira regra de negócio.',
  },
]

export const competencias = [
  {
    titulo: 'engenharia de prompt',
    texto: 'Instruções claras e verificáveis para modelos de linguagem: contexto, restrições e critério de aceite.',
    terminal: ['> contexto', '> restrições', '> critério de aceite', '✓ resposta verificável'],
  },
  {
    titulo: 'especificação de requisitos',
    texto: 'Antes da primeira linha de código, a regra de negócio é escrita com rigor, incluindo os casos de borda.',
    terminal: ['dado um prazo processual', 'quando cair em feriado', 'então conta em dias úteis', '✓ regra documentada'],
  },
  {
    titulo: 'code review',
    texto: 'Ciclos curtos de revisão, com foco em legibilidade, segurança e no que o teste ainda não cobre.',
    terminal: ['+ trigger handler', '~ nomes mais claros', '+ teste do caso de borda', '✓ aprovado'],
  },
  {
    titulo: 'testes',
    texto: 'Vitest, testes de sistema e testes de terminal. O que tem regra de negócio tem teste.',
    terminal: ['$ npm test', '✓ calculadoras trabalhistas', '✓ regras de negócio', '✓ tudo verde'],
  },
]

export const stack = [
  { grupo: 'front', itens: ['React', 'TypeScript', 'JavaScript', 'Astro', 'Vite', 'Tailwind CSS', 'GSAP', 'WebGL'] },
  { grupo: 'back', itens: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT', 'Java', 'Spring Boot'] },
  { grupo: 'além da web', itens: ['C', 'raylib', 'Haskell', 'Python', 'Salesforce', 'Apex', 'Flows'] },
  { grupo: 'entrega', itens: ['Vitest', 'GitFlow', 'Vercel', 'Railway', 'Cloudflare'] },
]

/** Tecnologias que este próprio site usa e que não aparecem na stack de nenhum projeto. */
export const usadoNesteSite = ['Tailwind CSS']

export const simbolos = ['{', '}', '/', '<', '>', '10', 'λ', '⌘', '*', '#', '01', '=', '§', '∆', '::', '()', '[]', '&']
