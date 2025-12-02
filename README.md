# Biblioteca Mobile

Projeto de frontend para a disciplina **Coding Mobile** (Prof. Geraldo Júnior). Aplicativo móvel criado com Expo + React Native + TypeScript para gerenciar uma pequena biblioteca: listar, criar, editar e excluir livros.

**Resumo**
- **Objetivo**: Implementar a interface móvel do sistema de biblioteca (consumo de API REST).
- **Autoria**: Código desenvolvido por Renato Delgado para a disciplina Coding Mobile (Prof. Geraldo Júnior).

**Tecnologias**
- **Framework**: `Expo` (React Native)
- **Linguagem**: `TypeScript`
- **Roteamento**: `expo-router` com `typedRoutes` (configuração em `app.json`)
- **Gerenciamento de assets**: pasta `assets` (imagens, fontes)
- **HTTP / API**: `fetch` nativo via `api/cliente.ts`

**Principais dependências (frontend)**
- `expo` / `expo-router` / `react-native` / `react` — núcleo do app
- TypeScript — tipagem estática

**Estrutura de pastas**
- **`app/`**: Diretório de rotas do Expo Router (páginas, layouts e modal). Contém:
  - `app/_layout.tsx` — layout principal
  - `app/(tabs)/` — rotas com abas: `index.tsx`, `add.tsx`, `sobre.tsx` e `_layout.tsx`
- **`api/`**: Chamadas à API REST
  - `api/cliente.ts` — funções `getLivros`, `createLivro`, `updateLivro`, `deleteLivro` e URL base da API
- **`components/`**: Componentes reutilizáveis da UI
  - `LivroCard.tsx`, `LivroForm.tsx`.
- **`types/`**
  - `livro.ts` — definição da interface `Livro`

**Arquitetura & Fluxo**
- A camada de UI consome a API via `api/cliente.ts`. Os componentes em `components/` são usados nas telas definidas em `app/`.
- Rotas e navegação são gerenciadas por `expo-router`; a pasta `app/` representa diretamente as rotas do aplicativo.

**Screenshots**
### Home
<img src="./screenshots/home.jpg" width="300" />

### Editar livro
<img src="./screenshots/patch.jpg" width="300" />

### Novo livro
<img src="./screenshots/post.jpg" width="300" />

### Sobre o App
<img src="./screenshots/about.jpg" width="300" />

**Configuração da API**
- A URL base da API está definida em `api/cliente.ts` (por exemplo: `http://192.168.0.53:3333/api/livros`).
- Se for necessário usar outro host (emulador/real device/servidor remoto), atualize `API_URL` em `api/cliente.ts` para o endereço correto do servidor.

**Como rodar (desenvolvimento)**
1. Instale dependências
```powershell
yarn install
```
2. Inicie o Metro/Expo
```powershell
yarn expo start -c
```
3. Abra no dispositivo ou emulador (QR code / opções do Expo DevTools).

Observação: se estiver testando em dispositivo físico na mesma rede, verifique a `API_URL` em `api/cliente.ts` apontando para o IP do computador que executa o servidor backend (ex.: `192.168.x.x`).

**Scripts úteis**
- `yarn expo start --clear` — inicia o servidor de desenvolvimento com cache limpo

**Pontos importantes**
- Projeto implementado em TypeScript com rotas tipadas (`expo-router` + `typedRoutes` habilitado em `app.json`).
- A comunicação com backend usa `fetch` e trata respostas/erros em `api/cliente.ts` (mensagens amigáveis de erro já preparadas).
- UI modularizada em componentes reutilizáveis dentro de `components/`.

**Sobre / Créditos**
- Disciplina: Coding Mobile — Prof. Geraldo Júnior
- Autor: Renato Delgado, aluno do 3° período do curso de Análise e Desenvolvimento de Sistemas da Faculdade Senac Pernambuco
