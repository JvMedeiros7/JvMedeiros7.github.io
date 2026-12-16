export type Filtro = 'destaques' | 'no-ar' | 'pessoais'

export type Projeto = {
  slug: string
  categoria: string
  descricao: string
  papel?: string
  stack: string[]
  selos: string[]
  /** link público; sem href vira um rótulo sem link (ex.: repositório privado) */
  link: { rotulo: string; href?: string }
  endereco: string
  telas: Midia[]
  filtros: Filtro[]
  /** link extra, como o vídeo completo da demonstração */
  demo?: { rotulo: string; href: string }
}

/** Uma tela do carrossel: imagem ou clipe curto (mudo, em loop). */
export type Midia =
  | { tipo: 'imagem'; src: string; legenda?: string }
  | { tipo: 'video'; src: string; poster: string; legenda?: string }

const telas = (slug: string, legendas: (string | undefined)[] = [undefined, undefined, undefined]): Midia[] =>
  legendas.map((legenda, i) => ({ tipo: 'imagem', src: `/img/projetos/${slug}-${i + 1}.jpg`, legenda }))

export const projetos: Projeto[] = [
  {
    slug: 'ponte-cultural',
    categoria: 'marketplace',
    descricao:
      'Marketplace que conecta produtores culturais a empresas patrocinadoras, com curadoria, editais e métricas de engajamento em tempo real.',
    papel: 'Co-fundador e dev full stack, na Residência Tecnológica Porto Digital (desde 04/2026).',
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Prisma', 'JWT'],
    selos: ['2º lugar · DemoDay Porto Digital', 'Top 10 do KickOff 2026 entre 60 equipes'],
    link: { rotulo: 'repositório privado' },
    endereco: 'ponte-cultural · protótipo',
    telas: telas('ponte-cultural', ['início', 'vitrine cultural', 'edital aberto', 'página do projeto', 'assistente Bel']),
    filtros: ['destaques'],
  },
  {
    slug: 'iara',
    categoria: 'jogo educativo',
    descricao:
      'Jogo educativo de horror corporativo sobre letramento em IA, feito no Projeto Integrador por um squad de 7 pessoas.',
    papel: 'Fiz a suíte de testes de sistema com bug tracker, a versão em C que roda no terminal e o suporte a controle de PS5.',
    stack: ['C', 'raylib', 'Haskell', 'GitFlow'],
    selos: ['1º lugar voto geral · Tecnight', 'Projeto destaque · MostraTech Design'],
    link: { rotulo: 'ver repositório', href: 'https://github.com/ByRodrigoVasco/IARA' },
    endereco: 'iara · modo sobrevivência',
    telas: [
      { tipo: 'video', src: '/img/projetos/iara-clipe-1.mp4', poster: '/img/projetos/iara-clipe-1.jpg', legenda: 'chefe: Impressora de Rescisões' },
      { tipo: 'imagem', src: '/img/projetos/iara-personagem.jpg', legenda: 'escolha de personagem' },
      { tipo: 'video', src: '/img/projetos/iara-clipe-2.mp4', poster: '/img/projetos/iara-clipe-2.jpg', legenda: 'chefe: Modelo Enviesado' },
      { tipo: 'imagem', src: '/img/projetos/iara-nivel.jpg', legenda: 'novo nível: escolha de poder' },
      { tipo: 'imagem', src: '/img/projetos/iara-fim.jpg', legenda: 'fim de partida e ranking' },
    ],
    demo: { rotulo: 'demonstração completa', href: 'https://www.youtube.com/watch?v=w3n0H6hxeks' },
    filtros: ['destaques'],
  },
  {
    slug: 'cantinas-ai',
    categoria: 'web app',
    descricao:
      'Pedidos antecipados para as cantinas do CESAR, com previsão do pico de pedidos e aviso por notificação com som.',
    papel: 'Feito no Hackathon Relâmpago, com testes em Vitest e deploy na Vercel.',
    stack: ['TypeScript', 'Vite', 'Vitest', 'Vercel'],
    selos: ['Vencedor · Hackathon Relâmpago'],
    link: { rotulo: 'abrir app', href: 'https://cantinas-cesar.vercel.app/' },
    endereco: 'cantinas-cesar.vercel.app',
    telas: telas('cantinas-ai'),
    filtros: ['destaques', 'no-ar'],
  },
  {
    slug: 'contrata-ai',
    categoria: 'salesforce',
    descricao:
      'Gestão de contratos, aditivos e renovações em Salesforce, com análise de risco por IA. Feito na Residência Tecnológica RiseUp do Porto Digital, em parceria com a Capgemini.',
    papel: 'Liderei o squad e gerenciei o andamento do desenvolvimento, em conjunto com um colega. O sistema usa Flows, processo de aprovação, Apex e integração com ViaCEP.',
    stack: ['Salesforce', 'Apex', 'Flows', 'LLM'],
    selos: ['Destaque da CESAR School · escolhido para o CODAY Porto Digital', 'Residência RiseUp · Porto Digital × Capgemini'],
    link: { rotulo: 'ver repositório', href: 'https://github.com/guialveess/sf-gestao-contratos' },
    endereco: 'github.com/guialveess/sf-gestao-contratos',
    telas: telas('contrata-ai', ['painel geral', 'contrato com assistente de IA', 'histórico contratual', 'todos os contratos', 'contrato assinado em PDF']),
    filtros: ['destaques'],
  },
  {
    slug: 'gestao-juridica',
    categoria: 'sistema interno',
    descricao:
      'Sistema do escritório em produção: processos, prazos em dias úteis, agenda automática, honorários e CRM em Kanban.',
    papel: 'Projeto pessoal, feito de ponta a ponta. A demonstração pública roda no navegador, sem servidor, com dados fictícios.',
    stack: ['Node.js', 'React', 'PostgreSQL', 'Prisma', 'Railway'],
    selos: ['Projeto pessoal · em produção'],
    link: { rotulo: 'ver repositório', href: 'https://github.com/JvMedeiros7/gestao-juridica-web' },
    demo: { rotulo: 'abrir demonstração', href: 'https://jvmedeiros7.github.io/gestao-juridica-web/' },
    endereco: 'jvmedeiros7.github.io/gestao-juridica-web',
    telas: telas('gestao-juridica', ['dashboard', 'prazos em dias úteis', 'agenda automática', 'captação em Kanban', 'processos']),
    filtros: ['pessoais', 'no-ar'],
  },
  {
    slug: 'demedeiros-adv',
    categoria: 'site institucional',
    descricao:
      'Site do escritório com quatro calculadoras trabalhistas testadas, blog com base legal e acessibilidade (Libras, movimento reduzido).',
    stack: ['Astro', 'TypeScript', 'GSAP', 'Vitest'],
    selos: ['Projeto pessoal · no ar'],
    link: { rotulo: 'visitar site', href: 'https://www.demedeirosadv.com.br/' },
    endereco: 'demedeirosadv.com.br',
    telas: telas('demedeiros-adv', ['início', 'calculadoras', 'situações do dia a dia', 'artigos', 'perguntas frequentes']),
    filtros: ['pessoais', 'no-ar'],
  },
  {
    slug: 'dezdose',
    categoria: 'e-commerce',
    descricao:
      'E-commerce headless da minha marca: abertura em WebGL, provador virtual e catálogo pela API da Nuvemshop via Cloudflare Pages Functions.',
    stack: ['JavaScript', 'WebGL', 'GSAP', 'Cloudflare'],
    selos: ['Projeto pessoal · no ar'],
    link: { rotulo: 'visitar loja', href: 'https://www.dezdose.com.br/' },
    endereco: 'dezdose.com.br',
    telas: telas('dezdose'),
    filtros: ['pessoais', 'no-ar'],
  },
  {
    slug: 'carbonwise',
    categoria: 'cli + web',
    descricao:
      'Cálculo da pegada de carbono de frotas: linha de comando em Python organizada em camadas MVC e uma vitrine web para simular o cálculo no navegador.',
    papel: 'Projeto do 1º período de ADS. Depois corrigi o bug de recursão do cadastro, cobri com testes e criei a vitrine web.',
    stack: ['Python', 'MVC', 'CLI', 'TypeScript'],
    selos: ['1º período · ADS'],
    link: { rotulo: 'ver repositório', href: 'https://github.com/JvMedeiros7/carbonwise-web' },
    demo: { rotulo: 'abrir vitrine', href: 'https://jvmedeiros7.github.io/carbonwise-web/' },
    endereco: 'jvmedeiros7.github.io/carbonwise-web',
    telas: telas('carbonwise'),
    filtros: ['no-ar'],
  },
]

export const filtros: { id: Filtro | 'todos'; rotulo: string }[] = [
  { id: 'todos', rotulo: 'todos' },
  { id: 'destaques', rotulo: 'premiados e destaques' },
  { id: 'no-ar', rotulo: 'no ar' },
  { id: 'pessoais', rotulo: 'pessoais' },
]

export const pad = (n: number) => String(n).padStart(2, '0')
