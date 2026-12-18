# Handoff

Passagem de bastão entre as máquinas de desenvolvimento. Este repositório é público: anotar aqui só informação técnica do projeto.

**Última atualização:** 18/12/2026, no Mac

## Feito

- Projeto clonado e validado no macOS com Node 26: `npm ci`, testes e build passando.
- `.gitattributes` adicionado para padronizar o fim de linha (LF) entre Windows e macOS.

## A seguir

- Validar o ciclo completo: push em uma máquina, pull na outra, e o caminho de volta.

## Rotina

1. Ao começar: `git pull` e ler este arquivo.
2. Ao terminar: `npm test`, `npm run build`, atualizar este arquivo, commit e push.

Atenção: todo push na `main` publica o site pelo GitHub Actions.
