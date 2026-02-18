import { useRef } from "react";
import type { MessageListProps } from "@/lib/types";
import { MessageBubble } from "./MessageBubble";

/**
 * Scrollable list of MessageBubble. Optional onScrollTop for infinite load.
 */
export function MessageList({
  messages,
  currentUserId,
  onScrollTop,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || !onScrollTop) return;
    const threshold = 100;
    if (el.scrollTop <= threshold) onScrollTop();
  };

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="flex h-full flex-col gap-1 overflow-y-auto px-3 py-2"
    >
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
}
