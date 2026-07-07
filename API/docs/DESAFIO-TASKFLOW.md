# Desafio — TaskFlow

## Visão geral

Construa uma aplicação de gestão de projetos estilo Trello, com colaboração em tempo real, em três projetos:

```
api/
web/
mobile/
```

Este projeto tem **autenticação real**, **relacionamentos N:N**, **ordenação persistida** e **atualização em tempo real via WebSocket**. O foco é arquitetura, modelagem de dados relacional, segurança e sincronização de estado entre múltiplos clientes.

## Objetivo do projeto

Permitir que equipes organizem trabalho em quadros (boards), com listas (colunas) e cards (tarefas) que podem ser movidos entre listas. Múltiplos usuários colaboram no mesmo board e veem as mudanças uns dos outros em tempo real.

### Exemplo de uso

Maria cria um workspace "Time de Produto" e dentro dele um board "Sprint 12". Ela cria três listas: "A fazer", "Em progresso" e "Concluído". Ela adiciona João como membro do board.

João entra no board, cria um card "Ajustar onboarding" na lista "A fazer", atribui a si mesmo, define um prazo e adiciona um comentário.

Maria, que está com o board aberto ao mesmo tempo, vê o card aparecer instantaneamente sem recarregar a página. Ela arrasta o card para "Em progresso" — João vê a movimentação acontecer na tela dele em tempo real.

## Stack sugerida

### API

- Node.js 20+
- Fastify
- PostgreSQL
- Knex ou Prisma (sua escolha — vale aprender Prisma se quiser algo novo)
- Socket.io
- Zod
- jsonwebtoken + bcrypt
- Redis (opcional, para cache e fila de notificações)

### Web

- React + Vite
- React Router
- Zustand ou Context API (gerenciamento de estado para o board em tempo real)
- @dnd-kit ou react-beautiful-dnd (drag and drop)
- socket.io-client
- React Hook Form + Zod
- Axios

### Mobile

- React Native + Expo
- Expo Router
- socket.io-client
- Axios
- Uma lib de drag and drop ou reordenação por toque (avalie o que existe para RN — não precisa ser idêntico ao web)

## Modelo de dados

### User

```json
{
  "id": "uuid",
  "nome": "Maria Silva",
  "email": "maria@example.com",
  "senhaHash": "...",
  "avatarUrl": null,
  "createdAt": "2026-06-01T10:00:00Z"
}
```

### Workspace

```json
{
  "id": "uuid",
  "nome": "Time de Produto",
  "ownerId": "uuid (User)",
  "createdAt": "2026-06-01T10:00:00Z"
}
```

### Board

```json
{
  "id": "uuid",
  "workspaceId": "uuid",
  "titulo": "Sprint 12",
  "descricao": "Board do sprint atual",
  "cor": "#534AB7",
  "createdAt": "2026-06-01T10:00:00Z"
}
```

### BoardMember (tabela de junção N:N)

```json
{
  "id": "uuid",
  "boardId": "uuid",
  "userId": "uuid",
  "role": "owner | editor | viewer",
  "joinedAt": "2026-06-01T10:00:00Z"
}
```

### List

```json
{
  "id": "uuid",
  "boardId": "uuid",
  "titulo": "A fazer",
  "posicao": 1000,
  "createdAt": "2026-06-01T10:00:00Z"
}
```

### Card

```json
{
  "id": "uuid",
  "listId": "uuid",
  "titulo": "Ajustar onboarding",
  "descricao": "Revisar o fluxo de cadastro",
  "posicao": 1000,
  "prazo": "2026-06-15",
  "responsavelId": "uuid (User, nullable)",
  "label": "bug | feature | melhoria | nenhuma",
  "createdAt": "2026-06-01T10:00:00Z",
  "updatedAt": "2026-06-01T10:00:00Z"
}
```

### Comment

```json
{
  "id": "uuid",
  "cardId": "uuid",
  "userId": "uuid",
  "texto": "Já comecei a mexer nisso",
  "createdAt": "2026-06-01T10:00:00Z"
}
```

## Sobre o campo `posicao`

Não use índices inteiros sequenciais (1, 2, 3...) para ordenar listas e cards — isso obriga você a reescrever vários registros toda vez que algo é movido.

Use **fractional indexing**: ao inserir um item entre a posição 1000 e 2000, salve ele com posição 1500. Ao mover para o início, use metade do valor do primeiro item. Pesquise sobre essa técnica antes de implementar — é usada em produtos reais como Figma e Linear.

## Autenticação e autorização

- `POST /auth/register` — cria usuário, retorna token
- `POST /auth/login` — valida credenciais, retorna access token + refresh token
- `POST /auth/refresh` — troca um refresh token válido por um novo access token
- Toda rota de board, list, card e comment exige um header `Authorization: Bearer <token>`
- Middleware de autorização: usuário só pode ver/editar um board se existir um `BoardMember` vinculando ele aquele board
- Apenas `role: owner` pode deletar o board ou remover membros
- `role: viewer` pode ver mas não criar/editar/mover cards

## Tempo real (WebSocket)

Eventos que devem ser emitidos e ouvidos via Socket.io:

| Evento          | Quando disparar                                           |
| --------------- | --------------------------------------------------------- |
| `card:created`  | Um card é criado em uma lista                             |
| `card:updated`  | Um card é editado (título, descrição, prazo, responsável) |
| `card:moved`    | Um card muda de lista ou de posição                       |
| `card:deleted`  | Um card é removido                                        |
| `list:created`  | Uma lista é criada                                        |
| `list:moved`    | Uma lista muda de posição                                 |
| `member:joined` | Um usuário é adicionado ao board                          |

Cada usuário conectado deve entrar em uma "sala" (room) correspondente ao `boardId` que está visualizando, para que eventos de um board não vazem para usuários em outro board.

## Regras de validação

### User

- `nome`: mínimo 2 caracteres
- `email`: formato válido, único no banco
- `senha`: mínimo 8 caracteres, ao menos 1 número (validar na criação, nunca retornar o hash na resposta)

### Board

- `titulo`: mínimo 3 caracteres
- `cor`: formato hexadecimal válido

### List

- `titulo`: mínimo 1 caractere
- `posicao`: número, gerado/recalculado no servidor

### Card

- `titulo`: mínimo 1 caractere
- `label`: enum `["bug", "feature", "melhoria", "nenhuma"]`
- `responsavelId`: se informado, deve ser um `BoardMember` válido daquele board

### Comment

- `texto`: mínimo 1 caractere

## Regras de consistência

- Não é possível criar uma List ou Card para um Board/List inexistente
- Não é possível adicionar um responsável que não seja membro do board
- Ao excluir um Board, todas as Lists, Cards e Comments relacionados devem ser removidos (cascade)
- Ao excluir uma List, todos os Cards dela devem ser removidos
- Um usuário não pode ser adicionado duas vezes ao mesmo board
- A API deve retornar 401 quando o token for inválido ou ausente
- A API deve retornar 403 quando o usuário não tiver permissão para a ação
- A API deve retornar 404 quando o recurso não existir
- A API deve retornar 400 quando os dados forem inválidos

## Rotas da API

### Auth

```
POST   /auth/register
POST   /auth/login
POST   /auth/refresh
GET    /auth/me
```

### Workspaces

```
GET    /workspaces
POST   /workspaces
GET    /workspaces/:idworkspace
PUT    /workspaces/:idworkspace
DELETE /workspaces/:idworkspace
```

### Boards

```
GET    /workspaces/:idworkspace/boards
POST   /workspaces/:idworkspace/boards
GET    /boards/:idboard
PUT    /boards/:idboard
DELETE /boards/:idboard
```

### Membros

```
GET    /boards/:idboard/members
POST   /boards/:idboard/members
DELETE /boards/:idboard/members/:iduser
```

### Lists

```
GET    /boards/:idboard/lists
POST   /boards/:idboard/lists
PUT    /lists/:idlist
DELETE /lists/:idlist
```

### Cards

```
GET    /lists/:idlist/cards
POST   /lists/:idlist/cards
GET    /cards/:idcard
PUT    /cards/:idcard
PATCH  /cards/:idcard/move
DELETE /cards/:idcard
```

### Comments

```
GET    /cards/:idcard/comments
POST   /cards/:idcard/comments
DELETE /comments/:idcomment
```

## Formato de erro padrão

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados inválidos",
    "details": [{ "field": "email", "message": "formato inválido" }]
  }
}
```

Códigos esperados: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 CONFLICT`, `500 INTERNAL_ERROR`.

## Telas — Web

1. **Login / Registro**
2. **Lista de Workspaces** — workspaces do usuário, botão criar novo
3. **Boards de um Workspace** — grid de boards, botão criar novo
4. **Board (tela principal)** — listas lado a lado, cards dentro de cada lista, drag and drop entre listas, indicador visual de quem mais está online no board
5. **Card detalhado** — modal ou tela com descrição, responsável, prazo, label, comentários
6. **Gerenciar membros** — adicionar/remover membros, ver roles

## Telas — Mobile

1. **Login / Registro**
2. **Lista de Workspaces**
3. **Boards de um Workspace**
4. **Board** — listas em scroll horizontal, cards com toque longo para mover (drag and drop touch ou modal de "mover para")
5. **Card detalhado**
6. **Notificações** — lista de eventos recentes (card atribuído a você, comentário no seu card)

## Seed inicial

- 2 usuários
- 1 workspace com os dois usuários como membros
- 1 board com 3 listas
- 8+ cards distribuídos entre as listas, com responsáveis variados
- Alguns comentários em pelo menos 2 cards

## Entregáveis

```
api/
web/
mobile/
README.md em cada projeto
docker-compose.yml (Postgres + Redis, se usar)
Seed inicial
.env.example
Instruções claras para rodar tudo
```

## Pontos extras opcionais

- Testes da API com Jest + Supertest, incluindo teste de autorização (usuário sem permissão recebendo 403)
- Cache com Redis nas consultas de board (e invalidação correta ao editar)
- Fila de notificações (BullMQ ou similar) para envio assíncrono de "você foi adicionado a um board"
- Histórico de atividades do board ("Maria moveu o card X para Em progresso")
- Deploy real da API (Railway, Render, Fly.io) e do Web (Vercel/Netlify)
- Upload de avatar de usuário
- Dark mode
