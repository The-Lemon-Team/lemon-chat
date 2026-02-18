import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Menu, Minus, Square, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const DEFAULT_WIDTH = 920;
const DEFAULT_HEIGHT = 640;
const MIN_WIDTH = 400;
const MIN_HEIGHT = 300;
const TITLE_BAR_HEIGHT = 40;

export interface FloatingChatWindowProps {
  children: ReactNode;
  title?: string;
  onDock?: () => void;
  defaultX?: number;
  defaultY?: number;
  defaultWidth?: number;
  defaultHeight?: number;
}

export function FloatingChatWindow({
  children,
  title = "Chat",
  onDock,
  defaultX = 80,
  defaultY = 60,
  defaultWidth = DEFAULT_WIDTH,
  defaultHeight = DEFAULT_HEIGHT,
}: FloatingChatWindowProps) {
  const [pos, setPos] = useState({ x: defaultX, y: defaultY });
  const [size, setSize] = useState({ w: defaultWidth, h: defaultHeight });
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const prevSizeRef = useRef({ w: defaultWidth, h: defaultHeight });
  const prevPosRef = useRef({ x: defaultX, y: defaultY });
  const dragRef = useRef({ startX: 0, startY: 0, startLeft: 0, startTop: 0 });
  const resizeRef = useRef<"e" | "s" | "se" | null>(null);
  const resizeStartRef = useRef({ x: 0, y: 0, w: 0, h: 0, left: 0, top: 0 });

  const clamp = useCallback(() => {
    setPos((p) => ({
      x: Math.max(0, Math.min(p.x, window.innerWidth - 100)),
      y: Math.max(0, Math.min(p.y, window.innerHeight - 80)),
    }));
    setSize((s) => ({
      w: Math.max(MIN_WIDTH, Math.min(s.w, window.innerWidth)),
      h: Math.max(MIN_HEIGHT, Math.min(s.h, window.innerHeight)),
    }));
  }, []);

  useEffect(() => {
    clamp();
  }, [clamp]);

  const handleTitleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startLeft: isMaximized ? prevPosRef.current.x : pos.x,
      startTop: isMaximized ? prevPosRef.current.y : pos.y,
    };
    window.addEventListener("mousemove", handleDragMove);
    window.addEventListener("mouseup", handleDragEnd);
  };

  const handleDragMove = (e: MouseEvent) => {
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPos({
      x: dragRef.current.startLeft + dx,
      y: dragRef.current.startTop + dy,
    });
  };

  const handleDragEnd = () => {
    window.removeEventListener("mousemove", handleDragMove);
    window.removeEventListener("mouseup", handleDragEnd);
    clamp();
  };

  const handleResizeStart = (dir: "e" | "s" | "se") => (e: React.MouseEvent) => {
    e.preventDefault();
    resizeRef.current = dir;
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      w: size.w,
      h: size.h,
      left: pos.x,
      top: pos.y,
    };
    window.addEventListener("mousemove", handleResizeMove);
    window.addEventListener("mouseup", handleResizeEnd);
  };

  const handleResizeMove = (e: MouseEvent) => {
    const d = resizeRef.current;
    if (!d) return;
    const dx = e.clientX - resizeStartRef.current.x;
    const dy = e.clientY - resizeStartRef.current.y;
    if (d === "e" || d === "se") {
      setSize((s) => ({
        ...s,
        w: Math.max(MIN_WIDTH, resizeStartRef.current.w + dx),
      }));
    }
    if (d === "s" || d === "se") {
      setSize((s) => ({
        ...s,
        h: Math.max(MIN_HEIGHT, resizeStartRef.current.h + dy),
      }));
    }
  };

  const handleResizeEnd = () => {
    resizeRef.current = null;
    window.removeEventListener("mousemove", handleResizeMove);
    window.removeEventListener("mouseup", handleResizeEnd);
    clamp();
  };

  const toggleMaximize = () => {
    if (isMaximized) {
      setPos(prevPosRef.current);
      setSize(prevSizeRef.current);
    } else {
      prevPosRef.current = pos;
      prevSizeRef.current = size;
      setPos({ x: 0, y: 0 });
      setSize({ w: window.innerWidth, h: window.innerHeight });
    }
    setIsMaximized(!isMaximized);
  };

  const currentPos = isMaximized ? { x: 0, y: 0 } : pos;
  const currentSize = isMaximized
    ? { w: window.innerWidth, h: window.innerHeight }
    : size;

  return (
    <div
      className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800"
      style={{
        position: "fixed",
        left: currentPos.x,
        top: currentPos.y,
        width: currentSize.w,
        height: currentSize.h,
        zIndex: 9999,
      }}
    >
      {/* Title bar */}
      <div
        onMouseDown={handleTitleMouseDown}
        className={cn(
          "flex shrink-0 items-center gap-2 border-b border-gray-200 bg-gray-50 px-2 dark:border-gray-700 dark:bg-gray-800",
          "cursor-grab active:cursor-grabbing"
        )}
        style={{ height: TITLE_BAR_HEIGHT }}
      >
        <Menu className="h-4 w-4 shrink-0 text-gray-500" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-gray-700 dark:text-gray-200">
          {title}
        </span>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setIsMinimized((m) => !m)}
            className="rounded p-1.5 text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-gray-200"
            aria-label="Minimize"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleMaximize}
            className="rounded p-1.5 text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-gray-200"
            aria-label={isMaximized ? "Restore" : "Maximize"}
          >
            <Square className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onDock}
            className="rounded p-1.5 text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-gray-200"
            aria-label="Dock window"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div className="relative flex-1 min-h-0 overflow-hidden">
          <div className="h-full w-full">{children}</div>

          {/* Resize handles (only when not maximized) */}
          {!isMaximized && (
            <>
              <div
                onMouseDown={handleResizeStart("e")}
                className="absolute right-0 top-0 h-full w-2 cursor-col-resize hover:bg-telegram-primary/20"
                aria-hidden
              />
              <div
                onMouseDown={handleResizeStart("s")}
                className="absolute bottom-0 left-0 h-2 w-full cursor-row-resize hover:bg-telegram-primary/20"
                aria-hidden
              />
              <div
                onMouseDown={handleResizeStart("se")}
                className="absolute bottom-0 right-0 h-3 w-3 cursor-se-resize rounded-tl bg-transparent hover:bg-telegram-primary/20"
                aria-hidden
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}
