# jv.medeiros · portfólio

Portfólio de João Vitor de Medeiros (Jv), desenvolvedor full stack em Recife.

React + Vite + TypeScript + Tailwind CSS v4. Sem bibliotecas de animação: tudo em CSS, canvas e `requestAnimationFrame`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # regras de texto e integridade dos dados
npm run build    # gera dist/
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Projetos (texto, stack, selos, links, telas) | `src/data/projetos.ts` |
| Perfil, links, trajetória, método e stack | `src/data/site.ts` |
| Ícones e cores das tecnologias (simple-icons) | `src/data/icones.ts` |
| Cores, fontes e animações globais | `src/index.css` |
| Imagens | `public/img/projetos/<slug>-1.jpg` a `-3.jpg` (1200x750) |

## O que tem na página

- **Abertura**: contador 000 a 100 (só na primeira visita da sessão).
- **Topo**: campo de símbolos em canvas que acende perto do cursor, nome que se decodifica a partir de símbolos, foto com degradê, anel girando e paralaxe.
- **Índice de projetos**: lista numerada com filtros (premiados, no ar, pessoais) e prévia que segue o cursor.
- **Projetos em detalhe**: filtros (premiados, no ar, pessoais) e um bloco por projeto com janela de navegador. As telas (imagens ou clipes curtos em vídeo, com legenda) trocam a cada 7 s em todos os projetos, com setas, bolinhas, teclado, pausa no hover e inclinação 3D. O tempo fica em `INTERVALO`, em `src/components/BrowserWindow.tsx`.
- **Método**: as quatro competências com mini terminais que digitam ao aparecer.
- **Stack**: duas faixas de logos em sentidos opostos e uma grade filtrável por grupo; cada card mostra em quais projetos a tecnologia foi usada (calculado a partir de `projetos[].stack`) e leva até eles.
- **Trajetória**: linha do tempo que se preenche com a rolagem, com cor por tipo (estudo, produto, direito).
- **Contato**: e-mail grande com botão de copiar, hora local de Recife, troca da cor de destaque e letreiro.
- **Menu de comandos**: `Ctrl+K` / `⌘K` (ou `/`) para navegar, abrir projetos, trocar tema e copiar o e-mail.
- **Tema claro e escuro** com revelação em círculo (View Transitions), salvo no navegador.

Acessibilidade: `prefers-reduced-motion` desliga abertura, animações e trocas automáticas; textos animados têm versão real para leitores de tela; foco visível em tudo; link para pular direto aos projetos.
