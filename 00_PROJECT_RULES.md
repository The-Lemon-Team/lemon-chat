# Project Rules & Context

## Project Type

React UI Library (Vite Library Mode) mimicking Telegram Desktop UI.

## Core Philosophy: "Dumb" Components

- **Zero Business Logic:** Components inside `src/lib` must NOT fetch data or manage global state.
- **Props Driven:** All data (chats, messages, user info) is passed via props.
- **Events:** User actions (click, send, scroll) are bubbled up via callbacks (e.g., `onSendMessage`, `onChatSelect`).

## Tech Stack

- **Framework:** React 18+ (TypeScript).
- **Build Tool:** Vite (configured for `lib` build).
- **Styling:** Tailwind CSS + `clsx` + `tailwind-merge`.
- **UI Primitives:** Shadcn UI (Radix UI).
- **Icons:** `lucide-react`.
- **Async Helpers:** `rxjs` (Only for optional hooks, not hardcoded into UI components).

## Visual Style (Telegram Clone)

- **Layout:** 3-Column Resizable Grid (Navigation | Chat List | Active Chat).
- **Theme:** Support Light/Dark modes.
- **Colors:**
  - Primary: Telegram Blue (`#3390ec`).
  - Background: Telegram pattern-like or solid light gray/dark gray.
  - Message Bubbles: Greenish for "Me", White/Gray for "Others".
