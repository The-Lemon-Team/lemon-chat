import type { ReactNode } from "react";

export interface TelegramLayoutProps {
  /** Left column: navigation sidebar (e.g. menu, folders, settings) */
  sidebarSlot: ReactNode;
  /** Middle column: chat list */
  chatListSlot: ReactNode;
  /** Right column: active chat window */
  chatWindowSlot: ReactNode;
}

/**
 * 3-column layout mimicking Telegram Desktop.
 * CSS Grid areas: [nav] [list] [main].
 * Mobile: single active column; Desktop: all three visible.
 */
export function TelegramLayout({
  sidebarSlot,
  chatListSlot,
  chatWindowSlot,
}: TelegramLayoutProps) {
  return (
    <div className="telegram-layout-grid grid h-full w-full grid-cols-1 grid-rows-[auto_1fr_1fr] bg-telegram-bg-light dark:bg-telegram-bg-dark md:grid-cols-[auto_1fr_1fr] md:grid-rows-1">
      <aside
        className="min-w-0 border-r border-gray-200 bg-telegram-sidebar-light dark:border-gray-700 dark:bg-telegram-sidebar-dark"
        style={{ gridArea: "nav" }}
      >
        {sidebarSlot}
      </aside>
      <section
        className="min-w-0 border-r border-gray-200 bg-white dark:border-gray-700 dark:bg-telegram-sidebar-dark"
        style={{ gridArea: "list" }}
      >
        {chatListSlot}
      </section>
      <main className="min-w-0 bg-telegram-bg-light dark:bg-telegram-bg-dark" style={{ gridArea: "main" }}>
        {chatWindowSlot}
      </main>
    </div>
  );
}
