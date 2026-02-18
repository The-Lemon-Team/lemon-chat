import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ResizeHandle } from "./ResizeHandle";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isDesktop;
}

export interface TelegramLayoutProps {
  sidebarSlot: ReactNode;
  chatListSlot: ReactNode;
  chatWindowSlot: ReactNode;
  /** Fixed width of nav column (px). Nav is not resizable. */
  navWidth?: number;
  /** Initial width of list column (px). Resizable via handle between list and main. */
  defaultListWidth?: number;
  /** Min width for list column (px) */
  minListWidth?: number;
}

const NAV_WIDTH = 80;
const DEFAULT_LIST_WIDTH = 320;
const MIN_LIST = 200;

/**
 * 3-column layout: fixed narrow nav (70px), resizable list, main fills rest.
 * Chat list and window are pinned to the right of the nav strip.
 */
export function TelegramLayout({
  sidebarSlot,
  chatListSlot,
  chatWindowSlot,
  navWidth = NAV_WIDTH,
  defaultListWidth = DEFAULT_LIST_WIDTH,
  minListWidth = MIN_LIST,
}: TelegramLayoutProps) {
  const [listWidth, setListWidth] = useState(defaultListWidth);
  const [resizing, setResizing] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startList, setStartList] = useState(0);
  const isDesktop = useIsDesktop();

  const handleListResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setResizing(true);
    setStartX(e.clientX);
    setStartList(listWidth);
  }, [listWidth]);

  useEffect(() => {
    if (!resizing) return;
    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - startX;
      setListWidth(Math.max(minListWidth, Math.min(600, startList + dx)));
    };
    const onUp = () => setResizing(false);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [resizing, startX, startList, minListWidth]);

  const HANDLE_WIDTH = 4;
  const gridStyle = isDesktop
    ? {
        gridTemplateColumns: `${navWidth}px ${listWidth}px ${HANDLE_WIDTH}px 1fr`,
        gridTemplateAreas: '"nav list handle main"',
      }
    : undefined;

  return (
    <div
      className="telegram-layout-grid grid h-full w-full grid-cols-1 grid-rows-[auto_1fr_1fr] bg-telegram-bg-light dark:bg-telegram-bg-dark md:grid-rows-1"
      style={gridStyle}
    >
      <aside
        className="min-w-0 shrink-0 border-r border-gray-200 bg-telegram-sidebar-light dark:border-gray-700 dark:bg-telegram-sidebar-dark"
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

      <div style={{ gridArea: "handle" }} className="hidden md:block">
        <ResizeHandle
          onResizeStart={handleListResizeStart}
          aria-label="Resize chat list"
        />
      </div>

      <main
        className="min-w-0 bg-telegram-bg-light dark:bg-telegram-bg-dark"
        style={{ gridArea: "main" }}
      >
        {chatWindowSlot}
      </main>
    </div>
  );
}
