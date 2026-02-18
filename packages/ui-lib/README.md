# @bubbles-chat/ui (ui-lib)

Пакет экспорта чата как UI-библиотеки. Содержит только конфигурацию сборки и зависимости:

- **package.json** — имя `@bubbles-chat/ui`, зависимости для компонентов чата, скрипты `build` / `dev`
- **vite.config.ts** — сборка библиотеки, entry указывает на `../chat-ui/src`
- **tailwind.config.js** / **postcss.config.js** — стили для сборки
- **src/dev-entry.ts** — реэкспорт из `../chat-ui/src` для dev (приложение резолвит сюда)

Исходный код компонентов лежит в **packages/chat-ui**; этот пакет только собирает и публикует их как `@bubbles-chat/ui`.

В основном проекте оркестрация: корень вызывает `npm run build --workspace=packages/ui-lib` и не привязан к структуре чата.
