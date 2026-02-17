import { Search } from "lucide-react";
import type { ChatListProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { ChatPreviewItem } from "./ChatPreviewItem";

/**
 * Chat list column: search at top, scrollable list of ChatPreviewItem.
 * Filtering by searchTerm is done here (simple title match) so the component stays presentational;
 * parent could pass pre-filtered chats instead if needed.
 */
export function ChatListColumn({
  chats,
  activeChatId,
  onChatSelect,
  searchTerm,
  onSearchChange,
}: ChatListProps) {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredChats = normalizedSearch
    ? chats.filter((c) => c.title.toLowerCase().includes(normalizedSearch))
    : chats;

  return (
    <div className="flex h-full flex-col bg-white dark:bg-telegram-sidebar-dark">
      {/* Search */}
      <div className="shrink-0 border-b border-gray-100 px-2 py-2 dark:border-gray-700">
        <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 dark:bg-gray-700/50">
          <Search className="h-4 w-4 shrink-0 text-gray-400 dark:text-gray-500" aria-hidden />
          <input
            type="search"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className={cn(
              "min-w-0 flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-500",
              "focus:outline-none dark:text-gray-100 dark:placeholder:text-gray-400"
            )}
            aria-label="Search chats"
          />
        </div>
      </div>

      {/* List — scrollable; structure ready for react-window if list grows */}
      <div
        className="flex-1 overflow-y-auto"
        role="list"
        aria-label="Chat list"
      >
        {filteredChats.length === 0 ? (
          <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
            {normalizedSearch ? "No chats match your search." : "No chats yet."}
          </div>
        ) : (
          filteredChats.map((chat) => (
            <ChatPreviewItem
              key={chat.id}
              chat={chat}
              isActive={activeChatId === chat.id}
              onClick={() => onChatSelect(chat.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
