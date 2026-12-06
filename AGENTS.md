# AGENTS.md

Instruções para agentes de IA que trabalham neste repositório.

## Sobre o projeto

Implementação do [TabNews](https://www.tabnews.com.br) utilizando agentes de IA.

## Stack

- [Next.js](https://nextjs.org) com App Router (diretório `app/`)
- JavaScript (sem TypeScript)
- Consulte o `package.json` para versões e dependências

## Comandos

- `npm install` — instala as dependências
- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — gera o build de produção
- `npm start` — inicia o servidor de produção (após o build)
- `npm test` — gera o build, sobe o servidor e roda os testes com Vitest
- `npm run lint` — verifica o código com ESLint
- `npm run lint:fix` — corrige automaticamente o que o ESLint conseguir
- `npm run format` — formata os arquivos com Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos

## Convenções

- Escreva textos da interface, commits e documentação em português.
- Mantenha as mudanças pequenas e focadas no que foi pedido.
- Antes de concluir uma tarefa, rode `npm run format` e `npm run lint`.
