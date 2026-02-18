# Bubbles Chat

Монорепозиторий: библиотека чата (UI) + веб-приложение. В перспективе — десктоп (Electron).

## Структура

- **`packages/chat-ui`** — только исходники компонентов чата (без сборки и без зависимостей экспорта).
- **`packages/ui-lib`** — пакет экспорта чата как UI-библиотеки: `package.json` с зависимостями для компонентов, `vite.config`, tailwind/postcss. Собирает из `chat-ui` и публикует `@bubbles-chat/ui`.
- **`apps/web`** — веб-приложение на Vite + React, зависит от `@bubbles-chat/ui` (резолвится в `ui-lib`), привязка только к ui-lib, не к chat-ui.
- **`backend`** — NestJS + Prisma + PostgreSQL + Socket.io (см. `backend/README.md`).

В корне только оркестрация: скрипты вызывают workspaces (`packages/ui-lib`, `apps/web`) без привязки к внутренней структуре чата.

## Команды (из корня)

```bash
npm install          # установка зависимостей по всем workspaces
npm run dev          # запуск apps/web (Vite dev)
npm run build        # сборка библиотеки + приложения
npm run build:lib    # только packages/chat-ui
npm run preview      # preview собранного apps/web
```

В режиме разработки приложение резолвит `@bubbles-chat/ui` в `packages/ui-lib/src/dev-entry.ts` (реэкспорт из chat-ui), поэтому отдельно собирать библиотеку не обязательно.

## Electron (рекомендация)

Чтобы позже собрать десктоп-приложение:

1. **Один код UI:** оставить текущую схему: `apps/web` — единственное React-приложение (Vite). Электрон будет только обёрткой.
2. **Добавить приложение Electron**, например `apps/electron`:
   - main-процесс (Node): создание окна, меню, протокол.
   - В dev: загрузка `http://localhost:5173` (Vite dev server).
   - В prod: загрузка `file://.../apps/web/dist/index.html` после `npm run build` в `apps/web`.
3. **Альтернатива:** [electron-vite](https://electron-vite.org/) — один конфиг для main + preload + renderer (renderer = Vite React). Тогда можно перенести `apps/web` в `apps/electron/renderer` или оставить `apps/web` и в Electron только подключать его сборку.

Итог: UI уже вынесен в библиотеку и используется в Vite-приложении; для Electron достаточно добавить main-процесс и указывать его на сборку или dev-сервер этого же приложения.
