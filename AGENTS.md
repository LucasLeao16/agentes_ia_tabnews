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
- `npm run dev` — sobe o banco de dados e inicia o servidor de desenvolvimento
- `npm run services:up` — sobe o banco de dados (PostgreSQL no Docker)
- `npm run services:stop` — para o banco de dados
- `npm run services:down` — remove o container do banco de dados
- `npm run build` — gera o build de produção
- `npm start` — inicia o servidor de produção (após o build)
- `npm test` — sobe o banco, gera o build, sobe o servidor e roda os testes com Vitest
- `npm run lint` — verifica o código com ESLint
- `npm run lint:fix` — corrige automaticamente o que o ESLint conseguir
- `npm run format` — formata os arquivos com Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos

## Convenções

- Escreva textos da interface, commits e documentação em português.
- Mantenha as mudanças pequenas e focadas no que foi pedido.
- Toda rota precisa de um teste E2E em `tests/`, que faz requisições ao servidor e usa o banco de dados de verdade, sem mocks.
- O branch `main` é protegido: toda mudança entra por pull request a partir de outro branch, e o merge só é liberado com os checks ESLint, Prettier e Vitest passando.
- Siga o GitHub Flow: atualize a `main` local, crie o branch a partir dela, abra o pull request e, depois do merge, apague o branch local e o remoto.
- Antes de concluir uma tarefa, rode `npm run format` e `npm run lint`.
