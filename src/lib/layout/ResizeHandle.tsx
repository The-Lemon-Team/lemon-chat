import { cn } from "@/lib/utils/cn";

export interface ResizeHandleProps {
  onResizeStart: (e: React.MouseEvent) => void;
  className?: string;
  "aria-label"?: string;
}

export function ResizeHandle({
  onResizeStart,
  className,
  "aria-label": ariaLabel = "Resize",
}: ResizeHandleProps) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={ariaLabel}
      onMouseDown={onResizeStart}
      className={cn(
        "w-1 shrink-0 cursor-col-resize bg-transparent transition-colors hover:bg-telegram-primary/30 md:w-1.5",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-telegram-primary",
        className
      )}
    />
  );
}
