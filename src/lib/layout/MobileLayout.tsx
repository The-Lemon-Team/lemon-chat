import { Menu, Search, ArrowLeft } from "lucide-react";
import type { IChatGroup, IChatPreview, IMessage } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { ChatPreviewItem } from "@/lib/chat-list";
import { MessageList } from "@/lib/message-bubble";
import { ChatInputArea } from "@/lib/chat-input";

const MOCK_GROUP_ALL_ID = "all";

export interface MobileLayoutProps {
  groups: IChatGroup[];
  activeGroupId: string;
  onGroupSelect: (id: string) => void;
  chats: IChatPreview[];
  activeChatId: string | undefined;
  onChatSelect: (id: string) => void;
  /** Called when user taps back from chat view (mobile) */
  onBackFromChat?: () => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  totalUnreadCount: number;
  onMenuClick: () => void;
  /** When chat is open */
  messages: IMessage[];
  currentUserId: string;
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
}

/**
 * Single column for xs (< 576px): header (burger, search, profiles), horizontal groups, list or chat.
 */
export function MobileLayout({
  groups,
  activeGroupId,
  onGroupSelect,
  chats,
  activeChatId,
  onChatSelect,
  onBackFromChat,
  searchTerm,
  onSearchChange,
  totalUnreadCount,
  onMenuClick,
  messages,
  currentUserId,
  inputValue,
  onInputChange,
  onSend,
}: MobileLayoutProps) {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredChats = normalizedSearch
    ? chats.filter((c) => c.title.toLowerCase().includes(normalizedSearch))
    : chats;

  const activeChat = activeChatId ? chats.find((c) => c.id === activeChatId) : null;

  return (
    <div className="flex h-full w-full flex-col bg-white dark:bg-gray-900">
      {/* Top bar: burger | search | profiles */}
      <header className="flex shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-2 py-2 dark:border-gray-700 dark:bg-gray-800">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          aria-label="Menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-gray-100 px-3 py-2 dark:bg-gray-700/50">
          <Search className="h-4 w-4 shrink-0 text-gray-400" aria-hidden />
          <input
            type="search"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none dark:text-gray-100 dark:placeholder:text-gray-400"
            aria-label="Search"
          />
        </div>
        <div className="flex shrink-0 gap-0.5" aria-hidden>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-8 w-8 rounded-full bg-gray-300 dark:bg-gray-600"
              style={{ marginLeft: i > 1 ? -8 : 0 }}
            />
          ))}
        </div>
      </header>

      {/* Horizontal groups */}
      <div className="shrink-0 border-b border-gray-100 dark:border-gray-700">
        <div className="flex gap-1 overflow-x-auto px-2 py-2 scrollbar-thin">
          {groups.map((g) => {
            const isAll = g.id === MOCK_GROUP_ALL_ID;
            const count = isAll ? totalUnreadCount : (g.unreadCount ?? 0);
            const isActive = activeGroupId === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onGroupSelect(g.id)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-telegram-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                )}
              >
                {g.name}
                {count > 0 && (
                  <span
                    className={cn(
                      "ml-1.5 rounded-full px-1.5 text-xs",
                      isActive ? "bg-white/25" : "bg-telegram-primary/20 text-telegram-primary dark:bg-telegram-primary/30"
                    )}
                  >
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content: list or chat */}
      {activeChatId ? (
        <>
          {/* Chat header: back + title */}
          <div className="flex shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-2 py-2 dark:border-gray-700 dark:bg-gray-800">
            <button
              type="button"
              onClick={onBackFromChat}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              aria-label="Back to chats"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <span className="min-w-0 truncate text-base font-semibold text-gray-900 dark:text-gray-100">
              {activeChat?.title ?? "Chat"}
            </span>
          </div>
          <div className="flex flex-1 min-h-0 flex-col bg-telegram-bg-light dark:bg-telegram-bg-dark">
            <MessageList messages={messages} currentUserId={currentUserId} />
            <ChatInputArea
              value={inputValue}
              onChange={onInputChange}
              onSend={onSend}
              onFileSelect={() => {}}
              onEmojiClick={() => {}}
              placeholder="Write a message..."
            />
          </div>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto" role="list" aria-label="Chat list">
          {filteredChats.length === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
              {normalizedSearch ? "No chats match your search." : "No chats yet."}
            </div>
          ) : (
            filteredChats.map((chat) => (
              <ChatPreviewItem
                key={chat.id}
                chat={chat}
                isActive={false}
                onClick={() => onChatSelect(chat.id)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
