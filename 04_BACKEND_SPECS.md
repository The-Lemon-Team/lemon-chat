# Backend Specification (NestJS + PostgreSQL)

## Tech Stack

- Framework: NestJS
- ORM: Prisma (лучший выбор для быстрой типизации между фронтом и беком)
- Database: PostgreSQL
- Real-time: Socket.io (для живого чата)

## Database Schema (Prisma)

- `User`: id, email, name, avatar.
- `Chat`: id, title, type (private/group), members (M-to-M).
- `Message`:
  - id (uuid)
  - content (text)
  - metadata (jsonb) - для хранения вложений и доп. данных анализа.
  - senderId, chatId.
  - createdAt (index).

## Analytics Readiness

- Добавь в сущность Message поле `analysisStatus` (enum: pending, processed, failed).
- Когда сообщение сохраняется, мы отправляем событие в RxJS поток на бекенде для фонового анализа.

## Task for Cursor:

1. Создай NestJS проект с Prisma.
2. Сгенерируй модули: Users, Chats, Messages.
3. Настрой Gateway для Socket.io, чтобы при сохранении сообщения в базу оно улетало в сокет нужного чата.
