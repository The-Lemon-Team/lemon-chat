# Bubbles Chat — Backend

NestJS + Prisma + PostgreSQL + Socket.io backend for the Telegram-like app.

## Tech stack

- **Framework:** NestJS
- **ORM:** Prisma
- **Database:** PostgreSQL (JSONB for message metadata)
- **Real-time:** Socket.io (WebSockets)
- **Container:** Docker & Docker Compose

## Quick start

### 1. Environment

From the **project root** (not `backend/`):

```bash
cp .env.example .env
# Edit .env if needed (defaults work with Docker Postgres).
```

### 2. Start with Docker (recommended)

From the **project root**:

```bash
# Start Postgres + backend (hot-reload)
docker compose up -d

# First time: run migrations
cd backend && npm install && npx prisma migrate dev
```

Or use the Makefile from the project root:

```bash
make bootstrap   # install deps, start Postgres, run migrations
make dev         # run backend locally (after make bootstrap or make up)
make docker-up   # start Postgres + app in Docker
make docker-down # stop containers
```

### 3. Start without Docker (local Postgres)

Ensure PostgreSQL 15 is running and create a DB (or use default from `.env`). Then:

```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start:dev
```

API: `http://localhost:3001`  
Socket.io namespace: `http://localhost:3001/chat`

## API overview

| Method | Path | Description |
|--------|------|-------------|
| CRUD | `/users` | Users |
| CRUD | `/chats` | Chats |
| CRUD | `/messages` | Messages |
| GET | `/messages/chat/:chatId` | Messages by chat (with `?take=&skip=&cursor=`) |
| POST | `/messages/:id/analyze` | Queue message for analysis (placeholder) |

## WebSocket (Socket.io)

- **Namespace:** `/chat`
- **Events:**
  - **Client → Server**
    - `joinChat` — payload: `{ chatId: string }`. Joins room for that chat.
    - `sendMessage` — payload: `{ content?, senderId, chatId, metadata? }`. Creates message in DB, queues for analysis, emits to room.
  - **Server → Client**
    - `newMessage` — payload: created message (id, content, senderId, chatId, metadata, createdAt, analysisStatus, sender?).

## React UI integration

1. Install a Socket.io client in the frontend: `npm i socket.io-client`.
2. Connect to `http://localhost:3001` (or your API origin) with path/namespace `/chat`.
3. On opening a chat: emit `joinChat` with `{ chatId }`.
4. On sending a message: emit `sendMessage` with `{ content, senderId, chatId, metadata? }`.
5. Listen for `newMessage` to append messages in real time.

## Database

- **Migrate (dev):** `npm run prisma:migrate` (in `backend/`)
- **Migrate (prod):** `npm run prisma:migrate:deploy`
- **Studio:** `npm run prisma:studio`

## Analysis placeholder

`MessageService.processMessageForAnalysis(messageId)` pushes `messageId` to an RxJS `Subject`. A subscriber (currently in the same service) simulates async work and sets `analysisStatus` to `COMPLETED` or `FAILED`. Replace with a real pipeline (queue worker, ML, etc.) when needed.
