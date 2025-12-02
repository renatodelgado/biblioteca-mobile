# Biblioteca Mobile

Frontend desenvolvido para a disciplina **Coding Mobile** (Prof. Geraldo Júnior).  
Aplicativo criado com **Expo + React Native + TypeScript** para listar, cadastrar, editar e excluir livros consumindo a API do backend.

---

## Resumo

- **Objetivo:** Criar a interface mobile completa do sistema de biblioteca.  
- **Autor:** Renato Delgado  
- **Stack:** Expo, React Native, TypeScript, Expo Router.

---

## Tecnologias Utilizadas

- **Framework:** Expo (React Native)
- **Linguagem:** TypeScript
- **Navegação:** `expo-router` com `typedRoutes`
- **HTTP:** `fetch` via `api/cliente.ts`

---

## Principais Dependências

| Categoria | Pacotes |
|----------|---------|
| Core | `expo`, `react-native`, `react` |
| Navegação | `expo-router` |
| Tipagem | `typescript` |

---

## Estrutura de Pastas

```
app/
 ├─ _layout.tsx
 ├─ (tabs)/
 │    ├─ _layout.tsx
 │    ├─ index.tsx       # Home
 │    ├─ add.tsx         # Criar livro
 │    └─ sobre.tsx       # Sobre o app

api/
 └─ cliente.ts           # Funções HTTP e API_URL

components/
 ├─ LivroCard.tsx
 └─ LivroForm.tsx

types/
 └─ livro.ts             # Interface Livro
```

---

## Arquitetura & Fluxo

A navegação segue o padrão do **Expo Router**, usando a pasta `app/` como estrutura de rotas.  
O consumo da API ocorre exclusivamente via **`api/cliente.ts`**, que centraliza:

- `getLivros()`
- `createLivro()`
- `updateLivro()`
- `deleteLivro()`

---

## Configuração da API (IMPORTANTE)

O aplicativo usa uma URL base configurada em:

```
api/cliente.ts
```

### Para que o app funcione no dispositivo físico ou emulador do Expo:

Você **deve colocar o IPv4 da sua máquina** como base da API.

Exemplo:

```ts
export const API_URL = "http://192.168.0.53:3333";
```

Para descobrir seu IPv4 no Windows:

```powershell
ipconfig
```

Procure por **Endereço IPv4**.

**Se o IP estiver errado, o app não conseguirá se conectar ao backend.**

---

## Rotas Consumidas pelo App

| Método | Rota           | Descrição               |
|--------|----------------|-------------------------|
| GET    | `/livros`      | Lista todos os livros   |
| GET    | `/livros/:id`  | Obtém um livro          |
| POST   | `/livros`      | Cadastra um livro       |
| PUT    | `/livros/:id`  | Atualiza um livro       |
| DELETE | `/livros/:id`  | Remove um livro         |

---

## Screenshots

### Home  
<img src="./screenshots/home.jpg" width="300" />

### Editar livro  
<img src="./screenshots/patch.jpg" width="300" />

### Novo livro  
<img src="./screenshots/post.jpg" width="300" />

### Sobre o App  
<img src="./screenshots/about.jpg" width="300" />

---

## Como Rodar o Projeto

### 1. Instale as dependências

```powershell
yarn install
```

### 2. Inicie o Metro/Expo

```powershell
yarn expo start -c
```

### 3. Abra o app no celular ou emulador  
Use o QR Code do Expo DevTools.

### Lembre-se

- Seu backend **deve estar rodando**.
- O celular e o computador precisam estar na **mesma rede Wi‑Fi**.
- Confirme se `API_URL` aponta para o **IPv4 correto**.

---

## Scripts Úteis

```bash
yarn expo start --clear
```

---

## Pontos Importantes

- Projeto usa `expo-router` com rotas tipadas.
- API centralizada com tratamento de erros.
- UI modularizada com componentes reutilizáveis.

---

## Créditos

- Disciplina: **Coding Mobile** — Prof. Geraldo Júnior  
- Autor: **Renato Delgado**, 3º período — ADS — Faculdade Senac Pernambuco  