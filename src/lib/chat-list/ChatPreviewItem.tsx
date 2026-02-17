import { Pin } from "lucide-react";
import type { IChatPreview } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { formatChatTime } from "./formatChatDate";

export interface ChatPreviewItemProps {
  chat: IChatPreview;
  isActive?: boolean;
  onClick: () => void;
}

/**
 * Single chat row in the list. Avatar, title, last message, time, badge, pin.
 * Structure prepared for react-window virtualization (stable height, data attributes).
 */
export function ChatPreviewItem({ chat, isActive, onClick }: ChatPreviewItemProps) {
  const hasUnread = chat.unreadCount > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      data-chat-id={chat.id}
      className={cn(
        "flex w-full min-h-[72px] shrink-0 items-center gap-3 border-b border-gray-100 px-3 py-2 text-left transition-colors dark:border-gray-700",
        "hover:bg-gray-50 dark:hover:bg-gray-800/60",
        isActive && "bg-telegram-primary/10 dark:bg-telegram-primary/20"
      )}
    >
      {/* Avatar */}
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-600">
        {chat.avatarUrl ? (
          <img
            src={chat.avatarUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300"
            style={{
              backgroundColor: `hsl(${(chat.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 360)}, 60%, 85%)`,
            }}
          >
            {chat.title.slice(0, 1).toUpperCase()}
          </div>
        )}
        {chat.status === "online" && (
          <span
            className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 dark:border-gray-800"
            aria-hidden
          />
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-semibold text-gray-900 dark:text-gray-100">
            {chat.title}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={cn(
                "text-xs tabular-nums",
                hasUnread ? "font-medium text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
              )}
            >
              {formatChatTime(chat.lastMessageDate)}
            </span>
            {chat.isPinned && (
              <Pin
                className="h-3.5 w-3.5 shrink-0 text-gray-400 dark:text-gray-500"
                aria-hidden
              />
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p
            className={cn(
              "truncate text-sm",
              hasUnread ? "font-medium text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
            )}
          >
            {chat.status === "typing..." ? (
              <em className="text-telegram-primary">typing...</em>
            ) : (
              chat.lastMessageContent
            )}
          </p>
          {hasUnread && (
            <span className="flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-full bg-telegram-primary px-1.5 text-xs font-medium text-white">
              {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
